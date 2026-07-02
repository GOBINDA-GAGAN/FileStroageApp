import { Schema, model, Types, Document, Model } from "mongoose";
import { formatBytes } from "src/utils/format-byte";

// Enum
export enum UploadSourceEnum {
    WEB = "WEB",
    API = "API"
}

// Document Interface
export interface FileDocument extends Document {
    userId: Types.ObjectId;
    originalName: string;
    storageKey: string;
    mimeType: string;
    size: number;
    formattedSize: string;
    ext: string;
    uploadVia: keyof typeof UploadSourceEnum;
    url: string;
    createdAt: Date;
    updatedAt: Date;
}

// Model Interface (Static Methods)
interface FileModelType extends Model<FileDocument> {
    calculateUsage(userId: Types.ObjectId): Promise<number>;
}

// Schema
const fileSchema = new Schema<FileDocument, FileModelType>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        originalName: {
            type: String,
            required: true
        },
        storageKey: {
            type: String,
            required: true
        },
        mimeType: {
            type: String,
            required: true
        },
        size: {
            type: Number,
            required: true
        },
        formattedSize: {
            type: String
        },
        ext: {
            type: String
        },
        uploadVia: {
            type: String,
            enum: Object.keys(UploadSourceEnum),
            default: UploadSourceEnum.WEB
        },
        url: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                ret.formattedSize = formatBytes(ret.size);
                return ret;
            }
        }
    }
);

// Static Method
fileSchema.statics.calculateUsage = async function (userId: Types.ObjectId) {
    const result = await this.aggregate([
        { $match: { userId } },
        {
            $group: {
                _id: null,
                totalSize: { $sum: "$size" }
            }
        }
    ]);

    return result[0]?.totalSize || 0;
};

// Model
export const FileModel = model<FileDocument, FileModelType>("File", fileSchema);