import mongoose from "mongoose";

const FeeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    course: {
      type: String,
      required: true,
    },

    batch: {
      type: String,
      default: "",
    },

    totalFee: {
      type: Number,
      required: true,
    },

    paidAmount: {
      type: Number,
      default: 0,
    },

    pendingAmount: {
      type: Number,
      default: 0,
    },

    paymentMethod: {
  type: String,
  enum: ["Cash", "Online", "UPI", "Card", "Bank Transfer"],
  default: "Online",
},

    paymentMethod: {
      type: String,
      enum: ["Cash", "UPI", "Card", "Bank Transfer"],
      default: "Cash",
    },

    lastPaymentDate: {
      type: Date,
      default: null,
    },

    remarks: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Fee ||
  mongoose.model("Fee", FeeSchema);