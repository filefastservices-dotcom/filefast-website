import { describe, it, expect } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import { MongoClient, ObjectId } from "mongodb";
import { LeadStore } from "../src/mongo.ts";
import { loadConfig } from "../src/config.ts";

describe.skipIf(process.env.RUN_INTEGRATION !== "true")("Mongo integration", () => {
  it("atomically claims new leads and persists status", async () => {
    const memory = await MongoMemoryServer.create();
    const uri = memory.getUri();
    const config = loadConfig({
      MONGODB_URI: uri, MONGODB_DB: "integration", MONGODB_COLLECTION: "leads", EMAIL_PROVIDER: "smtp",
      SMTP_HOST: "localhost", SMTP_USER: "u", SMTP_PASS: "p", FROM_EMAIL: "a@example.com",
      UNSUBSCRIBE_BASE_URL: "https://example.com/unsubscribe", HMAC_SECRET: "x".repeat(32)
    });
    const client = new MongoClient(uri); await client.connect();
    const collection = client.db("integration").collection("leads");
    const id = new ObjectId();
    const websiteLeadId = new ObjectId();
    const historicalLeadId = new ObjectId();
    const phoneOnlyLeadId = new ObjectId();
    await collection.insertMany([
      { _id: id, name: "Legacy queue test", email: "legacy@example.com", service: "GST", source: "integration", created_at: new Date(), email_status: "new", attempts: 0, last_attempt_at: null, email_response: null },
      { _id: websiteLeadId, name: "New website enquiry", email: "website@example.com", serviceInterested: "Monthly bookkeeping", source: "website", createdAt: new Date(), email_status: "new", attempts: 0 },
      // Historical records without queue state must never receive a delayed acknowledgement.
      { _id: historicalLeadId, name: "Historical website enquiry", email: "historical@example.com", serviceInterested: "GST", source: "website", createdAt: new Date() },
      { _id: phoneOnlyLeadId, name: "Phone-only enquiry", email: "", serviceInterested: "GST", source: "website", createdAt: new Date(), email_status: "skipped" }
    ]);
    const store = new LeadStore(config, "worker-test");
    try {
      await store.connect();
      const claimed = await store.claimBatch(5);
      expect(claimed).toHaveLength(2);
      expect(claimed.every((lead) => lead.email_status === "pending")).toBe(true);
      expect(claimed.every((lead) => lead.worker_id === "worker-test")).toBe(true);
      expect(claimed.map((lead) => lead._id.toString())).toContain(websiteLeadId.toString());
      expect(claimed.map((lead) => lead._id.toString())).not.toContain(historicalLeadId.toString());
      expect(claimed.find((lead) => lead._id.toString() === websiteLeadId.toString())?.serviceInterested).toBe("Monthly bookkeeping");
      expect(await store.claimBatch(5)).toHaveLength(0);
    } finally { await store.close(); await client.close(); await memory.stop(); }
  });
});
