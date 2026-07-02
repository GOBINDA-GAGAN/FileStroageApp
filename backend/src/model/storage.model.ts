import { Schema, model, Types, Document, Model } from "mongoose";

export interface StorageDocument extends Document {
    userId: Types.ObjectId;
    totalSpace: number;
    usedSpace: number;
    availableSpace: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface StorageModel extends Model<StorageDocument> {
    calculateAvailableSpace(userId: Types.ObjectId): Promise<number>;
}

const DEFAULT_STORAGE = 15 * 1024 * 1024 * 1024; // 15 GB

const storageSchema = new Schema<StorageDocument, StorageModel>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
            index: true,
        },

        totalSpace: {
            type: Number,
            default: DEFAULT_STORAGE,
        },

        usedSpace: {
            type: Number,
            default: 0,
        },

        availableSpace: {
            type: Number,
            default: DEFAULT_STORAGE,
        },
    },
    {
        timestamps: true,
    }
);

// Automatically calculate available space
storageSchema.pre("save", function () {
    this.availableSpace = this.totalSpace - this.usedSpace;
});

// Static Method
storageSchema.statics.calculateAvailableSpace = async function (
    userId: Types.ObjectId
): Promise<number> {
    const storage = await this.findOne({ userId });

    if (!storage) {
        return 0;
    }

    return storage.totalSpace - storage.usedSpace;
};

const Storage = model<StorageDocument, StorageModel>(
    "Storage",
    storageSchema
);

export default Storage;