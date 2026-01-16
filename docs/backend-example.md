
proxy.js

Страница
1
из
1
100 %
// === Relight Widget (Cloudflare Worker) ===
// Uses GPT Image 1.5 via FAL API for relighting

// Helper: CORS headers - Restricted to specific origins
function getCorsHeaders(request) {
    const origin = request.headers.get('Origin') || ''

    const allowedOrigins = [
        'https://overchat.ai',
        'https://www.overchat.ai',
        'https://landing.overchat.ai',
        'https://www.landing.overchat.ai',
    ]

    const isLocalhost = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(
        origin
    )
    const allowOrigin =
        isLocalhost || allowedOrigins.includes(origin)
            ? origin
            : 'https://overchat.ai'

    return {
        'Access-Control-Allow-Origin': allowOrigin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
    }
}

export default {
    async fetch(request, env) {
        // Handle preflight CORS requests
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                status: 204,
                headers: getCorsHeaders(request),
            })
        }

        // Enforce POST only
        if (request.method !== 'POST') {
            return new Response(
                JSON.stringify({ error: 'Method not allowed' }),
                {
                    status: 405,
                    headers: {
                        ...getCorsHeaders(request),
                        'Content-Type': 'application/json',
                    },
                }
            )
        }

        const jsonHeaders = {
            ...getCorsHeaders(request),
            'Content-Type': 'application/json',
        }

        try {
            const ct = request.headers.get('content-type') || ''
            if (!ct.includes('application/json'))
                throw new Error('Expected application/json')

            const body = await request.json()
            const { imageUrl, direction, quality, brightness, color } = body

            if (!imageUrl) throw new Error('No image URL provided')
            if (!direction) throw new Error('No direction specified')
            if (!quality) throw new Error('No quality specified')
            if (brightness === undefined)
                throw new Error('No brightness specified')
            if (!color) throw new Error('No color specified')

            // Map direction to descriptive text
            const directionDescriptions = {
                front: 'from the front, directly facing the subject',
                back: 'from behind the subject (backlighting/rim light)',
                left: 'from the left side of the subject',
                right: 'from the right side of the subject',
                top: 'from above (top-down lighting)',
                bottom: 'from below (underlighting)',
            }

            // Map quality to descriptive text
            const qualityDescriptions = {
                soft: 'soft, diffused light with gentle shadows and smooth gradients',
                hard: 'hard, directional light with sharp shadows and high contrast',
            }

            // Brightness interpretation
            // 0% = low key, almost black, only highlights visible
            // 100% = high key, bright, almost no shadows, blown-out highlights
            let brightnessDescription
            if (brightness <= 10) {
                brightnessDescription =
                    'extremely low-key lighting, nearly black with only the faintest highlights visible'
            } else if (brightness <= 25) {
                brightnessDescription =
                    'low-key, dramatic lighting with deep shadows and minimal fill'
            } else if (brightness <= 40) {
                brightnessDescription =
                    'moderately dark, moody lighting with prominent shadows'
            } else if (brightness <= 60) {
                brightnessDescription =
                    'balanced, natural lighting with normal shadow-to-highlight ratio'
            } else if (brightness <= 75) {
                brightnessDescription =
                    'bright, well-lit scene with reduced shadows'
            } else if (brightness <= 90) {
                brightnessDescription =
                    'high-key lighting, very bright with minimal shadows'
            } else {
                brightnessDescription =
                    'extremely high-key, almost blown-out highlights with virtually no shadows'
            }

            const directionText =
                directionDescriptions[direction] || `from the ${direction}`
            const qualityText = qualityDescriptions[quality] || quality

            // Construct the prompt
            const prompt = `You are a professional relighting model. Relight this image without changing anything else about the subject, composition, or background. Only modify the lighting.

Light direction: ${directionText}
Light quality: ${qualityText}
Brightness/exposure: ${brightnessDescription} (${brightness}% on a scale where 0% is nearly black and 100% is blown-out bright)
Light color: ${color} (apply this color tint to the KEY LIGHT illuminating the subject)

Important instructions:
- Keep the subject, pose, clothing, background, and all other elements exactly the same
- Only change how light falls on the scene
- The light color affects the KEY LIGHT on the subject, NOT the entire image:
  * The colored light should tint the subject's skin, clothing, and nearby surfaces that the key light directly hits
  * Distant backgrounds (sky, far walls, landscapes) should NOT change color - they retain their original colors
  * Nearby background elements may receive subtle color spill if they are close enough to catch reflected/spilled light
  * Think of it like a colored gel on a studio light pointed at the subject, not a color filter over the camera lens
- The background can become darker or brighter based on how exposure would naturally adjust, but its hue should remain largely unchanged
- Maintain photorealistic quality and natural light falloff behavior`

            console.log('Using prompt:', prompt)

            // Prepare FAL API request for GPT Image 1.5
            const falInput = {
                prompt: prompt,
                image_urls: [imageUrl],
                image_size: 'auto',
                quality: 'high',
                input_fidelity: 'high',
                num_images: 1,
                output_format: 'png',
            }

            const falHeaders = { 'Content-Type': 'application/json' }
            if (env && env.FAL_KEY)
                falHeaders['Authorization'] = `Key ${env.FAL_KEY}`

            // Submit to queue
            const falResp = await fetch(
                'https://queue.fal.run/fal-ai/gpt-image-1.5/edit',
                {
                    method: 'POST',
                    headers: falHeaders,
                    body: JSON.stringify(falInput),
                }
            )

            const falText = await falResp.text()
            let queue
            try {
                queue = JSON.parse(falText)
            } catch {
                throw new Error(
                    'Invalid JSON from FAL submit: ' + falText.slice(0, 200)
                )
            }

            if (!queue.status_url || !queue.response_url)
                throw new Error('No status/response URL returned from FAL')

            const statusUrl = queue.status_url
            const responseUrl = queue.response_url

            // Poll for completion (up to 3 minutes)
            let attempts = 0
            while (attempts < 60) {
                await new Promise((r) => setTimeout(r, 3000))
                const statusResp = await fetch(statusUrl, {
                    headers: falHeaders,
                })
                const statusText = await statusResp.text()
                let status
                try {
                    status = JSON.parse(statusText)
                } catch {
                    throw new Error(
                        'Invalid JSON from FAL status: ' +
                            statusText.slice(0, 200)
                    )
                }

                if (status.status === 'COMPLETED') {
                    const resultResp = await fetch(responseUrl, {
                        headers: falHeaders,
                    })
                    const resultText = await resultResp.text()
                    let result
                    try {
                        result = JSON.parse(resultText)
                    } catch {
                        throw new Error(
                            'Invalid JSON from FAL result: ' +
                                resultText.slice(0, 200)
                        )
                    }

                    const outUrl =
                        result.images?.[0]?.url ||
                        result.images?.[0] ||
                        result.data?.images?.[0]?.url ||
                        result.url ||
                        null

                    if (!outUrl)
                        throw new Error('No image URL found in FAL result')

                    return new Response(
                        JSON.stringify({
                            success: true,
                            imageUrl: outUrl,
                            requestId: queue.request_id || null,
                            direction,
                            quality,
                            brightness,
                            color,
                            prompt,
                        }),
                        { status: 200, headers: jsonHeaders }
                    )
                }

                if (status.status === 'FAILED') {
                    throw new Error(
                        'FAL generation failed: ' +
                            JSON.stringify(status.error || status)
                    )
                }

                attempts++
            }

            throw new Error('Generation timed out after 3 minutes')
        } catch (err) {
            console.error('ERROR:', err.message)
            return new Response(
                JSON.stringify({
                    error: 'Relighting failed',
                    details: err.message,
                    success: false,
                }),
                { status: 500, headers: jsonHeaders }
            )
        }
    },
}
Вы вошли в аккаунт
vienamdenismironov@gmail.com

Denis Mironov
Сменить аккаунт
ОК
proxy.js. На экране.
