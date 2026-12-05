import mongoose from "mongoose";
const vaultItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    // Ciphertext is opaque to the API. Do not store plaintext secrets here.
    ciphertext: { type: String, required: true },
    iv: { type: String, required: true },
    salt: { type: String, required: true },
    version: { type: Number, default: 1 },
  },
  { timestamps: true },
);
export default mongoose.model("VaultItem", vaultItemSchema);
