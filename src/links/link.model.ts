import mongoose, { Schema } from "mongoose"

export interface ILink {
    originalUrl: string;
    shortCode: string;
    clicks: number;
    expiresAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

const LinkSchema = new Schema<ILink>({

    originalUrl: {
        type: String,
        required: true,
        trim: true,
    },

    shortCode: {
        type: String,
        required: true,
        unique: true,
        minlength: 6,
        maxlength: 8,
    },
    clicks: {
        type: Number,
        default: 0,
        min: 0,
    },

    expiresAt: {
        type: Date,
        default: null,
    },
},
    {
        timestamps: true,
    }
)

const Link = mongoose.model<ILink>("Link", LinkSchema)

export default Link