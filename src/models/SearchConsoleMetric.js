import mongoose from "mongoose";

const Schema = new mongoose.Schema({
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  dimension: { type: String, enum: ["page", "query"], required: true },
  key: { type: String, required: true },
  clicks: { type: Number, default: 0 },
  impressions: { type: Number, default: 0 },
  ctr: { type: Number, default: 0 },
  position: { type: Number, default: 0 }
}, { timestamps: true });

Schema.index({ startDate: 1, endDate: 1, dimension: 1, key: 1 }, { unique: true });
Schema.index({ endDate: -1, dimension: 1, clicks: -1 });

export default mongoose.models.SearchConsoleMetric || mongoose.model("SearchConsoleMetric", Schema);
