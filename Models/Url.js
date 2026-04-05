import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    shortCode: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    longUrl: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                try {
                    new URL(v);
                    return true;
                } catch (e) {
                    return false;
                }
            },
            message: props => `${props.value} is not a valid URL`
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const Url = mongoose.model("shortUrl", urlSchema);