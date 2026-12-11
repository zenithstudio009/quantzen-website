import mongoose from "mongoose";

const whitepaperDownloadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: 160,
    },
    email: {
      type: String,
      required: [true, "Email ID is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"],
    },
    company: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },
    whitepaperNumber: {
      type: String,
      required: true,
      trim: true,
    },
    whitepaperSlug: {
      type: String,
      required: true,
      trim: true,
    },
    whitepaperTitle: {
      type: String,
      required: true,
      trim: true,
    },
    source: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "website",
    },
    userEmailSent: {
      type: Boolean,
      default: false,
    },
    adminEmailSent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("WhitepaperDownload", whitepaperDownloadSchema);
