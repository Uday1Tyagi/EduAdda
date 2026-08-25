import mongoose from "mongoose";

const BatchSchema = new mongoose.Schema(
  {
    batchName: {
      type: String,
      required: true,
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    timing: {
      type: String,
      required: true,
    },

    days: {
      type: String,
      required: true,
    },

    capacity: {
      type: Number,
      default: 30,
    },

    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],

    status: {
      type: String,
      enum: ["Active", "Completed"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Batch ||
  mongoose.model("Batch", BatchSchema);