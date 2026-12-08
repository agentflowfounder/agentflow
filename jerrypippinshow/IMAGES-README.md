# The Jerry Pippin Show - website redesign

Sub-folder of agentflow. The live, Lovable-synced code belongs in its own repo
(agentflowfounder/jerrypippinshow); this folder holds a mirrored copy plus the
build assets.

- Lovable templates: Homepage, Shows, Highlights & Tributes, About Jerry, Pippin Place, Contact
- Stack: React + Tailwind (Lovable), Cloudflare Workers + D1 + R2 + Workers AI + Vectorize
- image_manifest.json: 26 quick-test images from fal-ai/flux/schnell, with final sizes
- scripts/fetch-images.mjs: downloads them into public/site/
- Do not reuse PaintersMax resources.
