import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema(
  {
    teacherId: {
      type: String,
      unique: true,
      required: true,
    },

    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    qualification: {
      type: String,
      default: "",
    },

    experience: {
      type: String,
      default: "",
    },

    specialization: {
      type: String,
      default: "",
    },

    salary: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      default: "Active",
    },

    courses: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Teacher ||
  mongoose.model("Teacher", TeacherSchema);