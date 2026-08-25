import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      default: "",
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      default: "",
    },

    profilePhoto: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Male",
    },

    dob: {
      type: Date,
    },

    address: {
      type: String,
      default: "",
    },

    parentName: {
      type: String,
      default: "",
    },

    parentPhone: {
      type: String,
      default: "",
    },

    course: {
      type: String,
      required: true,
    },

    // Assigned Batch
    batch: {
      type: String,
      default: "Not Assigned",
    },

    // Assigned Teacher
    teacher: {
      type: String,
      default: "",
    },

    // Batch Timing
    batchTime: {
      type: String,
      default: "",
    },

    // Batch Days
    batchDays: {
      type: String,
      default: "",
    },

    // Course Fees
    fees: {
      type: Number,
      default: 0,
    },

    // Amount Paid
    paidFees: {
      type: Number,
      default: 0,
    },

    // Remaining Fees
    remainingFees: {
      type: Number,
      default: 0,
    },

    feeStatus: {
      type: String,
      enum: ["Pending", "Partial", "Paid"],
      default: "Pending",
    },

    progress: {
      type: Number,
      default: 0,
    },

    attendance: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    admissionDate: {
      type: Date,
      default: Date.now,
    },

    lastLogin: {
      type: Date,
    },

    // Optional Notes
    remarks: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Student ||
  mongoose.model("Student", StudentSchema);