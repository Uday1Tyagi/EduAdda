import mongoose from "mongoose";

const AdmissionSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    course: {
      type: String,
      required: true,
    },

    paymentAmount: {
      type: Number,
      required: true,
    },

    transactionId: {
      type: String,
      required: true,
    },

    screenshot: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },

    remarks: {
      type: String,
      default: "",
    },

    approvedBy: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Admission ||
  mongoose.model("Admission", AdmissionSchema);