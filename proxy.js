/**
 * Vibe Code Logo Generator - Cloudflare Worker Proxy
 * Proxies requests to FAL AI API for logo generation.
 *
 * Endpoints:
 * - Text-to-Image: fal-ai/nano-banana
 * - Image-to-Image: fal-ai/nano-banana/edit
 *
 * @author Vibe Code
 * @version 1.0.0
 */

/**
 * Returns CORS headers for the response.
 * Allows requests from localhost and specific origins.
 *
 * @param {Request} request - The incoming request
 * @returns {Object} CORS headers object
 */
function getCorsHeaders(request) {
  const origin = request.headers.get("Origin") || "";

  const allowedOrigins = [
    "https://overchat.ai",
    "https://www.overchat.ai",
    "https://landing.overchat.ai",
    "https://www.landing.overchat.ai",
  ];

  const isLocalhost = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const isFileProtocol = origin === "null"; // file:// protocol sends null origin
  const allowOrigin =
    isLocalhost || isFileProtocol || allowedOrigins.includes(origin)
      ? origin || "*"
      : "https://overchat.ai";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

export default {
  /**
   * Handles incoming fetch requests.
   *
   * @param {Request} request - The incoming request
   * @param {Object} env - Environment variables (FAL_KEY)
   * @returns {Response} JSON response with generated image URLs or error
   */
  async fetch(request, env) {
    // Handle preflight CORS requests
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: getCorsHeaders(request),
      });
    }

    // Enforce POST only
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: {
          ...getCorsHeaders(request),
          "Content-Type": "application/json",
        },
      });
    }

    const jsonHeaders = {
      ...getCorsHeaders(request),
      "Content-Type": "application/json",
    };

    try {
      const ct = request.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        throw new Error("Expected application/json");
      }

      const body = await request.json();
      const { prompt, image_url, style } = body;

      if (!prompt) throw new Error("No prompt provided");

      // Build full prompt with style
      const stylePrompts = {
        minimalist: "minimalist, clean, simple shapes, white space",
        geometric: "geometric shapes, mathematical precision, angular",
        lettermark: "typography-based, letter logo, monogram style",
        emblem: "emblem style, badge, crest, enclosed design",
        abstract: "abstract, non-representational, artistic",
        "3d-render": "3D render, dimensional, realistic lighting, volumetric",
        gradient: "gradient colors, smooth transitions, modern",
        vintage: "vintage, retro, classic, aged texture",
        "hand-drawn": "hand-drawn, sketchy, organic lines, artistic",
        monogram: "monogram, interlocked letters, elegant",
        "flat-design": "flat design, no shadows, simple colors",
        "line-art": "line art, single stroke, outline only",
        badge: "badge style, circular, enclosed",
        mascot: "mascot character, friendly, illustrated",
        "negative-space": "negative space design, clever use of space",
        retro: "retro style, 70s-80s aesthetic, nostalgic",
        corporate: "corporate, professional, business-appropriate",
      };

      const styleModifier = stylePrompts[style] || "";
      const fullPrompt = `Professional logo design: ${prompt}. Style: ${styleModifier}. High quality, vector-like, suitable for branding.`;

      // Determine endpoint based on whether image is provided
      const isImageToImage = !!image_url;
      const endpoint = isImageToImage
        ? "https://queue.fal.run/fal-ai/nano-banana/edit"
        : "https://queue.fal.run/fal-ai/nano-banana";

      // Prepare FAL API request
      const falInput = {
        prompt: fullPrompt,
        negative_prompt:
          "blurry, low quality, pixelated, text, watermark, signature",
        aspect_ratio: "1:1",
        output_format: "png",
        num_inference_steps: 30,
        num_images: 4,
        input_fidelity: "high",
        sync_mode: false,
      };

      // Add image-specific params for Image-to-Image
      if (isImageToImage) {
        falInput.image_urls = [image_url]; // API expects an array of URLs
        falInput.strength = 0.7; // Balance between original and generated
      }

      // FAL API key from environment or hardcoded (for development)
      if (!env?.FAL_KEY) {
        throw new Error("Missing FAL_KEY environment variable");
      }
      const falKey = env.FAL_KEY;

      const falHeaders = {
        "Content-Type": "application/json",
        Authorization: `Key ${falKey}`,
      };

      // Submit to queue
      const falResp = await fetch(endpoint, {
        method: "POST",
        headers: falHeaders,
        body: JSON.stringify(falInput),
      });

      const falText = await falResp.text();
      let queue;
      try {
        queue = JSON.parse(falText);
      } catch {
        throw new Error(
          "Invalid JSON from FAL submit: " + falText.slice(0, 200)
        );
      }

      if (!queue.status_url || !queue.response_url) {
        throw new Error(
          "No status/response URL returned from FAL: " + JSON.stringify(queue)
        );
      }

      const statusUrl = queue.status_url;
      const responseUrl = queue.response_url;

      // Poll for completion (up to 3 minutes, every 3 seconds)
      let attempts = 0;
      const maxAttempts = 60;
      const pollInterval = 3000;

      while (attempts < maxAttempts) {
        await new Promise((r) => setTimeout(r, pollInterval));

        const statusResp = await fetch(statusUrl, {
          headers: falHeaders,
        });

        const statusText = await statusResp.text();
        let status;
        try {
          status = JSON.parse(statusText);
        } catch {
          throw new Error(
            "Invalid JSON from FAL status: " + statusText.slice(0, 200)
          );
        }

        if (status.status === "COMPLETED") {
          const resultResp = await fetch(responseUrl, {
            headers: falHeaders,
          });

          const resultText = await resultResp.text();
          let result;
          try {
            result = JSON.parse(resultText);
          } catch {
            throw new Error(
              "Invalid JSON from FAL result: " + resultText.slice(0, 200)
            );
          }

          // Extract image URLs from result
          const images = result.images || result.data?.images || [];
          const imageUrls = images.map((img) => img.url || img).filter(Boolean);

          if (imageUrls.length === 0) {
            console.error("Full FAL Result:", JSON.stringify(result, null, 2));
            throw new Error(`No images found in FAL result. Status: ${status.status}, Result: ${JSON.stringify(result)}`);
          }

          return new Response(
            JSON.stringify({
              success: true,
              images: imageUrls,
              requestId: queue.request_id || null,
              prompt: fullPrompt,
              style: style,
              isImageToImage: isImageToImage,
            }),
            { status: 200, headers: jsonHeaders }
          );
        }

        if (status.status === "FAILED") {
          throw new Error(
            "FAL generation failed: " + JSON.stringify(status.error || status)
          );
        }

        attempts++;
      }

      throw new Error("Generation timed out after 3 minutes");
    } catch (err) {
      console.error("ERROR:", err.message);
      return new Response(
        JSON.stringify({
          error: "Logo generation failed",
          details: err.message,
          success: false,
        }),
        { status: 500, headers: jsonHeaders }
      );
    }
  },
};
