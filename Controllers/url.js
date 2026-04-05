import { Url } from "../Models/Url.js"
import shortid from "shortid"

export const shortUrl = async (req, res) => {
    try {
        console.log("\n📨 POST /short request received");
        console.log("📦 Request body:", JSON.stringify(req.body, null, 2));
        console.log("📋 Content-Type:", req.headers['content-type']);

        const longUrl = req.body.longUrl;

        if (!longUrl || longUrl.trim() === '') {
            console.log("❌ No URL provided");
            return res.status(400).json({error: "URL is required"});
        }

        console.log("✅ URL received:", longUrl);

        // Generate short code
        const shortCode = shortid.generate();
        const shortUrlFull = `${req.protocol}://${req.get('host')}/${shortCode}`;

        console.log("🔄 Generated shortCode:", shortCode);
        console.log("🔗 Short URL:", shortUrlFull);

        // Create database record
        console.log("💾 Creating database record...");
        const newUrl = new Url({ shortCode, longUrl });
        const saved = await newUrl.save();

        console.log("✅ Successfully saved to database:", saved);

        res.json({
            success: true,
            shortUrl: shortUrlFull,
            longUrl: longUrl,
            message: "URL shortened successfully"
        });

    } catch (error) {
        console.error("\n❌ ERROR in shortUrl controller:");
        console.error("Error message:", error.message);
        console.error("Error name:", error.name);
        console.error("Full error:", error);

        res.status(500).json({
            error: error.message || "Failed to shorten URL",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

export const getOriginalUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;
        console.log("\n🔍 GET /" + shortCode + " - Looking up short code");

        const originalUrl = await Url.findOne({ shortCode });

        if (originalUrl) {
            console.log("✅ Found:", originalUrl.longUrl);
            res.redirect(originalUrl.longUrl);
        } else {
            console.log("❌ Short code not found:", shortCode);
            res.status(404).json({
                error: "Invalid short code",
                shortCode: shortCode
            });
        }
    } catch (error) {
        console.error("❌ Error in getOriginalUrl:", error.message);
        res.status(500).json({error: "Error retrieving URL"});
    }
}
