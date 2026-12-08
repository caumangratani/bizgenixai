// One image library (checked 8 Dec 2026). ChatGPT, Gemini/Nano Banana and business image prompts.
// Product notes were re-read on OpenAI's and Google's own pages that day.
import type { Playbook } from './content';

const checked = '2026-12-08';

export const aiPlaybooks: Playbook[] = [
  {
    slug: 'chatgpt-photo-editing-prompts',
    title: 'ChatGPT Photo Editing Prompts, Gemini and AI',
    h1: 'ChatGPT photo editing prompts, Gemini photo prompts and AI image prompts',
    description: 'ChatGPT photo editing prompts, Gemini prompts and AI image prompts. One library: each says what changes and what must stay.',
    topic: 'Content and marketing',
    question: 'What are good ChatGPT, Gemini and AI image prompts?',
    answer: 'Upload the photo when you are editing, and give the tool one instruction in three parts: what must stay the same, what may change, and how the finished image should look. The library below is split by tool: ChatGPT edits, Gemini and Nano Banana, then AI image prompts by business use.',
    words: 4494,
    minutes: 14,
    keyword: '',
    fromReel: false,
    checked,
    file: '/downloads/playbooks/chatgpt-photo-editing-prompts.txt',
    html: `<p>This page is the library for three searches: ChatGPT photo editing prompts, Gemini photo prompts (including Nano Banana) and AI image prompts for business. Use the section for the tool you have open. Every prompt says what must stay the same and what may change. Replace anything in [square brackets].</p>
<h2 id="chatgpt">ChatGPT photo editing prompts</h2>
<h3>How to use these prompts</h3>
<ul>
<li>Open a ChatGPT chat where you can create or edit images, upload your photo, then paste one prompt. ChatGPT's own help says projects can take uploaded images and can generate images. Whether a photo edit is offered depends on your plan and region. If you cannot upload an image, check what your plan currently allows. Checked 8 December 2026.</li>
<li>Change one thing at a time. Ask for the next change in a follow-up message. It is easier to undo one change than five.</li>
<li>Compare the result with the original at full size before you use it.</li>
<li>Replace anything in [square brackets] with your own details.</li>
</ul>
<h3>The formula: keep, change, finish</h3>
<p>Most "edit" prompts fail because they only say what to change, so the model redraws everything. Say what must stay the same first.</p>
<pre>Edit this photo. Keep [what must not change]. Change [one thing]. Finish with [the look or format you want].</pre>
<p>Example:</p>
<pre>Edit this photo. Keep the person, their face, clothing and pose exactly the same. Change the background to a plain light-grey studio wall. Finish with soft, even lighting and a sharp, natural look.</pre>
<p>Google's prompting notes for its Gemini image model give the same advice for edits: be direct about what changes and what stays.</p>
<h3>Clean-up and clarity (prompts 1 to 6)</h3>
<h4>1. Sharpen a soft photo</h4>
<pre>Edit this photo. Keep the people, composition, colours and framing exactly the same. Make it sharper and clearer: recover fine detail, reduce noise and compression marks, and keep skin and fabric looking natural, not smoothed. Do not add or remove anything.</pre>
<h4>2. Fix a dark photo</h4>
<pre>Edit this photo. Keep everything the same except the exposure. Brighten the shadows and balance the light so details are visible, without blowing out the highlights or washing out the colours.</pre>
<h4>3. Remove a distraction</h4>
<pre>Edit this photo. Remove [the signboard / the wire / the bin / the stranger] on the [left / right / background]. Fill the space so it matches the surrounding area. Keep everything else exactly the same.</pre>
<h4>4. Straighten and fix perspective</h4>
<pre>Edit this photo. Straighten the horizon and correct the perspective so vertical lines look vertical. Keep all content and colours the same and fill any edges naturally.</pre>
<h4>5. Reduce glare and reflections</h4>
<pre>Edit this photo. Reduce the glare and reflections on [the glasses / the window / the glass case]. Keep the rest of the image exactly the same.</pre>
<h4>6. Restore an old photo</h4>
<pre>Edit this old photograph. Remove scratches, dust and fold marks and repair faded areas. Keep faces, expressions, clothing and composition exactly as they are. Keep it looking like an old photograph; do not modernise it.</pre>
<h3>Light, colour and background (prompts 7 to 12)</h3>
<h4>7. Plain studio background</h4>
<pre>Edit this photo. Keep the person, their face, clothing and pose exactly the same. Replace the background with a plain [light-grey] studio backdrop with soft, even lighting. Keep clean, natural edges around the hair and shoulders.</pre>
<h4>8. Blur the background</h4>
<pre>Edit this photo. Keep the subject exactly the same and in sharp focus. Blur the background gently, like a photo taken with a wide-aperture lens, so the subject stands out.</pre>
<h4>9. Warm evening light</h4>
<pre>Edit this photo. Keep the subject, pose and composition exactly the same. Relight the scene with warm golden-hour sunlight from the [left], with soft shadows. Keep skin tones natural.</pre>
<h4>10. Black and white</h4>
<pre>Edit this photo. Convert it to a black-and-white photograph with rich contrast and fine detail. Keep the composition exactly the same.</pre>
<h4>11. Fix a colour cast</h4>
<pre>Edit this photo. Correct the white balance so whites look white and skin tones look natural. Keep the composition and everything else the same.</pre>
<h4>12. Match your brand look</h4>
<pre>Edit this photo. Keep the subject and composition the same. Adjust the colour grading to a clean, bright look with [deep green and gold] accents in the background, without changing the real colours of the product or clothing.</pre>
<h3>Crop and format (prompts 13 and 14)</h3>
<h4>13. Square for Instagram</h4>
<pre>Edit this photo into a 1:1 square. Keep the main subject centred with comfortable space around it. If extra background is needed, extend it naturally. Do not change the subject.</pre>
<h4>14. Vertical for stories and reels</h4>
<pre>Edit this photo into a 9:16 vertical image. Keep the subject in the upper-middle, leave clear space at the top and bottom for text, and extend the background naturally. Do not change the subject.</pre>
<h3>Portraits, without changing the face (prompts 15 to 17)</h3>
<h4>15. Natural retouch</h4>
<pre>Edit this portrait. Keep the person's identity, face shape, expression, hair and clothing exactly the same. Make small, natural improvements only: even out the lighting and reduce shine. Keep real skin texture with visible pores. Do not slim, smooth or reshape anything.</pre>
<h4>16. Profile picture background</h4>
<pre>Edit this portrait for a professional profile picture. Keep the face, expression, hair and clothing exactly the same. Place the person against a softly blurred office background in neutral tones, with soft, flattering light. Square crop, head and shoulders centred.</pre>
<h4>17. Change one clothing colour</h4>
<pre>Edit this photo. Change only the colour of the [shirt] to [navy blue]. Keep the person's face, pose, background and everything else exactly the same, and keep the fabric folds and shadows natural.</pre>
<p>For a full prompt that raises the quality of a low-resolution portrait without altering the face, use <a href="/playbooks/ai-image-upscale-prompt-without-changing-face">our image-quality prompt</a>.</p>
<h3>Text and finishing (prompts 18 to 20)</h3>
<h4>18. Add exact text</h4>
<pre>Edit this photo. Keep the image exactly the same and add the text "[exact words]" in [white], clean sans-serif letters at the [bottom], large enough to read on a phone. Spell it exactly as written.</pre>
<h4>19. Three crops for three platforms</h4>
<pre>From this photo, make three versions: a 1:1 square, a 4:5 vertical and a 16:9 landscape. Keep the same subject and colours in each, and extend the background naturally where needed.</pre>
<h4>20. Before and after</h4>
<pre>Using this photo, create a side-by-side image: the original on the left and an improved version on the right (better light, sharper detail, same people and composition). Add the small labels "Before" and "After".</pre>
<h3>Six prompts for business photos</h3>
<h4>B1. Product on a white background (online store)</h4>
<pre>Edit this product photo for an online store. Keep the product exactly the same: its shape, colour, label, text and logo must not change. Remove the background and place the product on a pure white background with a soft natural shadow underneath. Even, bright lighting, sharp focus, square image.</pre>
<h4>B2. Product in a lifestyle scene</h4>
<pre>Edit this product photo. Keep the product exactly the same, including shape, colour, label and logo. Place it on a [wooden kitchen counter] in soft morning window light, with [a few simple props that suit the product] out of focus behind it. Realistic photograph, shallow depth of field, 4:5 vertical.</pre>
<h4>B3. Shop front in the evening</h4>
<pre>Edit this photo of our shop front. Keep the building, signboard text, shutters and layout exactly the same. Make it look like early evening with the shop lights switched on and a clean pavement. Do not add people, vehicles or signs. Keep it realistic.</pre>
<h4>B4. Team photo clean-up</h4>
<pre>Edit this team photo. Keep every person's face, expression, clothing and position exactly the same. Clean up the background by removing clutter, wires and stray objects, and make the light even across the group. Keep it a natural group photograph.</pre>
<h4>B5. Event photo for LinkedIn</h4>
<pre>Edit this event photo for a LinkedIn post. Keep the people and any banner text exactly the same. Crop to a 1.91:1 landscape with the speaker in focus, brighten the shadows and reduce noise. Do not add anything.</pre>
<h4>B6. Offer poster from a product photo</h4>
<pre>Create a poster from this product photo. Keep the product exactly the same. Add the headline "[exact headline]" in large, bold letters at the top and the line "[exact offer line]" at the bottom. Use a [dark green] background with [gold] accents. Spell every word exactly as written. 4:5 vertical.</pre>
<h3>Check before you publish</h3>
<ul>
<li>Product photos: check the label, colour, size and any printed text against the real product. If the picture no longer matches what the customer will receive, do not use it.</li>
<li>Faces and hands: look at the eyes, teeth and fingers first. If a face has changed, run it again or use the original.</li>
<li>Text: read every word in the image. Image tools still misspell words.</li>
<li>Keep the original file. Never overwrite it with the edited version.</li>
<li>Do not present an edited photo as untouched where that matters: identity documents, evidence, insurance claims, or a listing that must show the real item or place.</li>
<li>Only edit photos of other people when they have agreed, and check the rules of the platform where you will post.</li>
</ul>
<p><strong>On this page:</strong> <a href="#ai-image-prompts">AI image prompts for business</a> · <a href="#gemini">Gemini and Nano Banana photo prompts</a> · <a href="/playbooks/chatgpt-prompt-shortcuts">ChatGPT prompt shortcuts</a> · <a href="/resources/ai-prompt-library-for-business">AI prompt library for business</a> · <a href="/tools/ai-jobs/make-a-simple-poster-or-flyer">poster or flyer job</a> · <a href="/tools/ai-jobs/write-product-or-service-descriptions">product descriptions</a></p><h2 id="gemini">Gemini and Nano Banana photo prompts</h2>
<h3>What Nano Banana is</h3>
<p>Nano Banana is Google's name for the image model in the Gemini app. On 8 December 2026 Google announced Nano Banana 3 in the Gemini app, with custom styles and more precise edits. Earlier prompting notes for Nano Banana Pro (Gemini's image model) still describe the useful habit: name the subject, composition, action, location and style, and for an edit be direct about what changes. Menus and model names move, so use the image tool your Gemini app shows today and do not chase a viral look.</p>
<h3>Google's formula</h3>
<pre>[Subject]. [Composition: close-up, wide, low angle]. [Action]. [Location]. [Style: photograph, illustration, flat design].</pre>
<p>For an edit, lead with what stays:</p>
<pre>Edit this photo. Keep [what must not change] exactly the same. Change only [one thing].</pre>
<p>When you upload more than one image, say what each one is for. Google's notes use that pattern: one image for the product, another for the style or the background.</p>
<pre>Use image A for the product, which must stay the same shape, colour and label. Use image B only for the background colour and light.</pre>
<h3>Ten edit prompts</h3>
<h4>1. Keep the face, change the background</h4>
<pre>Edit this photo. Keep the person's identity, face shape, expression, hair, clothing and pose exactly the same. Replace only the background with a plain light-grey studio wall and soft, even light. Keep natural edges around the hair.</pre>
<h4>2. Remove one distraction</h4>
<pre>Edit this photo. Remove only [the wire / the bin / the sign] in the [background]. Fill that area so it matches what is around it. Keep every person, object and colour otherwise exactly the same.</pre>
<h4>3. Brighten a dark photo</h4>
<pre>Edit this photo. Keep the subject, colours and framing the same. Lift the shadows so detail is visible, without blowing out the highlights or changing skin tone.</pre>
<h4>4. Sharpen without smoothing skin</h4>
<pre>Edit this photo. Keep identity, face, clothing and framing exactly the same. Recover fine detail and reduce noise. Keep real skin texture and visible pores. Do not slim, smooth or reshape anything.</pre>
<h4>5. Straighten a building</h4>
<pre>Edit this photo. Straighten vertical lines so the building stands upright, and level the horizon. Keep the signboard text, colours and everything in the frame the same. Fill any new edges naturally.</pre>
<h4>6. Soften the background</h4>
<pre>Edit this photo. Keep the subject sharp and unchanged. Blur only the background, gently, so the subject stands out. Do not add or remove anything.</pre>
<h4>7. Fix a colour cast</h4>
<pre>Edit this photo. Correct the white balance so whites look white and skin or product colours look natural. Keep the composition and every object the same.</pre>
<h4>8. Product on white, locked</h4>
<pre>Edit this product photo. Keep the product's shape, colour, label, logo and printed text exactly the same. Remove the background and place the product on pure white with a soft shadow. Square crop, even light.</pre>
<h4>9. Extend to a vertical story</h4>
<pre>Edit this photo into a 9:16 vertical frame. Keep the subject unchanged and in the upper-middle. Extend the background naturally and leave clear space at the top and bottom for text.</pre>
<h4>10. Change one colour only</h4>
<pre>Edit this photo. Change only the colour of the [kurta] to [deep green]. Keep the person's face, pose, background, folds and shadows exactly the same.</pre>
<p>If the face still shifts, use <a href="/playbooks/ai-image-upscale-prompt-without-changing-face">the image-quality prompt</a>, which lists what must stay identical before it asks for detail. The same keep-change-finish pattern is on the <a href="#chatgpt">ChatGPT photo editing prompts</a> page.</p>
<h3>Six prompts that generate a new image</h3>
<h4>11. Studio product</h4>
<pre>Studio photograph of a [matte black steel water bottle] on a seamless light-grey background, three-quarter view, soft shadow, even softbox light, sharp focus, realistic, square 1:1.</pre>
<h4>12. Lifestyle product</h4>
<pre>A [cotton kurta] folded on a pale wooden table beside a small brass bowl, morning window light, shot from slightly above, shallow depth of field, realistic, 4:5.</pre>
<h4>13. Flat lay</h4>
<pre>Flat-lay photograph from directly above of a [three-piece spice set] on pale stone, a few curry leaves at the edge, soft diffused light, clean and realistic, square 1:1.</pre>
<h4>14. Empty shop interior</h4>
<pre>A wide photograph of an empty, tidy [clothing shop] in the morning, racks in a straight line, natural light from the front windows, no people, no readable text, 16:9.</pre>
<h4>15. Office with no people</h4>
<pre>A bright office desk with a laptop, notebook and a plant, morning light, empty chair, space on the right for text, no people, realistic, 16:9.</pre>
<h4>16. Festive still life</h4>
<pre>A square greeting image: a brass diya and a short marigold garland on a deep green background, calm and uncluttered, empty space in the centre for a message. No text.</pre>
<h3>Four business prompts</h3>
<h4>17. Product on a seamless background</h4>
<pre>Product photograph of a [stainless-steel tiffin] on a seamless [off-white] background, three-quarter angle, soft natural shadow, even light, sharp label, realistic, square. The label text must read exactly "[paste the real label]".</pre>
<h4>18. Poster with exact text</h4>
<pre>A 4:5 poster. Subject: a tray of [mithai] in warm lamp light, framed from slightly above. Headline in bold white letters at the top, spelled exactly: "[exact headline]". Smaller line at the bottom, spelled exactly: "[exact offer line]". Deep red and gold, clean layout, empty of any other words.</pre>
<h4>19. Localise text, keep the picture</h4>
<pre>Edit this image. Translate only the headline into [Hindi], spelled correctly, and keep the same font style, size and position. Keep the product, colours, layout and every other word exactly the same.</pre>
<h4>20. A four-image set of one product</h4>
<pre>Create four photographs of the same [ceramic mug]: 1 front, 2 three-quarter, 3 top-down, 4 in a hand on a wooden table. Same mug colour, same logo, same soft daylight, same realistic style. Label none of them. Square 1:1 each.</pre>
<h3>Check before you publish</h3>
<ul>
<li>Read every word. Google's prompting notes say text rendering and spelling can still fail, including in translation.</li>
<li>Compare faces, hands, labels and logos with the original or the real product.</li>
<li>Keep the original file. Do not overwrite it.</li>
<li>Do not present an edit as an untouched photo where that matters: identity, evidence, or a listing of a real item or place.</li>
<li>Only edit another person's photo with their agreement.</li>
<li>Label an illustration of a building, plant or result that is not a real photograph.</li>
</ul>
<p><strong>On this page:</strong> <a href="#chatgpt">ChatGPT photo editing prompts</a> · <a href="#ai-image-prompts">AI image prompts for business</a> · <a href="/guides/claude-vs-chatgpt-vs-gemini-for-business">Claude, ChatGPT and Gemini for business</a></p><h2 id="ai-image-prompts">AI image prompts for business</h2>
<h3>The formula</h3>
<p>Google's prompting notes for its Gemini image model, checked on 8 December 2026, suggest naming the subject, the composition, the action, the location and the style. Add two things for business work: the use and the size.</p>
<pre>[Subject] + [Action] + [Setting] + [Framing] + [Style], for [use], [size or ratio].</pre>
<p>Weak: "tea stall poster". Better:</p>
<pre>A poster for a neighbourhood tea stall: a steaming glass of masala chai on a worn wooden counter at dawn, framed from slightly above, warm illustration style, deep green and gold colours. Leave empty space at the top for a headline. 4:5 vertical.</pre>
<p>Three habits that help:</p>
<ol>
<li>Write sentences, not keyword lists.</li>
<li>Describe what you want, not what you do not want ("an empty street", not "no cars").</li>
<li>Put any words that must appear in quotation marks and ask the tool to spell them exactly. Then check them. Google's own notes say spelling in images can still fail.</li>
</ol>
<h3>Edit by saying what stays</h3>
<p>When you already have an image, say what changes and what stays. Ask for one change at a time.</p>
<pre>Keep the product and layout exactly the same. Change only the background to pale green.</pre>
<h3>Product photos (prompts 1 to 4)</h3>
<h4>1. White-background product shot</h4>
<pre>Studio product photograph of a [stainless-steel tiffin box] on a seamless white background, shot from a three-quarter angle with a soft shadow, even softbox lighting, sharp focus, realistic, square 1:1.</pre>
<h4>2. Lifestyle product shot</h4>
<pre>A [handmade cotton kurta] folded on a [light wooden table] beside a [small brass plant pot] in soft window light, shot from slightly above, warm natural look, shallow depth of field, 4:5 vertical.</pre>
<h4>3. Flat lay</h4>
<pre>Flat-lay photograph from directly above of a [skincare set of three bottles and a jar] arranged on a [pale stone surface] with [a few green leaves], soft diffused light, clean minimal style, square 1:1.</pre>
<h4>4. Packaging concept</h4>
<pre>A clean concept render of a [kraft-paper box] for [dry fruits] standing on a white surface, with a blank area on the front for a logo, soft studio light, realistic, three-quarter view.</pre>
<p>Use the packaging image as a concept only. Add the real label in your design software.</p>
<h3>Posters and offers (prompts 5 to 7)</h3>
<h4>5. Offer poster with exact text</h4>
<pre>A poster for [a sweet shop's Diwali offer]. A tray of [assorted mithai] in warm lamp light, framed from slightly above. Headline in bold white letters at the top: "[exact headline]". Smaller line at the bottom: "[exact offer line]". Deep red and gold colours, clean layout, 4:5 vertical. Spell every word exactly as written.</pre>
<h4>6. Event invitation</h4>
<pre>An invitation graphic for a [business owners' AI workshop]. Clean modern layout, navy background with fine gold lines and a subtle abstract network pattern. Text: title "[exact title]", date "[date]", place "[venue]". Leave space at the bottom for a QR code. 4:5 vertical.</pre>
<h4>7. Menu card</h4>
<pre>A one-page menu card design for a [cafe] with three sections: Coffee, Snacks, Desserts. Warm cream background, dark green headings, simple line illustrations. Use these items exactly as written: [paste your items]. A4 portrait.</pre>
<h3>Social posts and stories (prompts 8 to 10)</h3>
<h4>8. Instagram post cover</h4>
<pre>A square Instagram post cover for a [chartered accountancy firm] about "[topic]". Clean flat design in navy and gold with a simple icon of [a document and a rupee symbol]. Headline text: "[exact headline]". Leave a small area at the bottom right for the logo. 1:1.</pre>
<h4>9. Story background</h4>
<pre>A vertical 9:16 story background with a soft gradient from [green to cream] and a subtle paper texture. Keep the centre empty for text and stickers, and the top and bottom 15 percent free of detail. No text.</pre>
<h4>10. Quote card</h4>
<pre>A quote card for LinkedIn: the quote "[exact quote]" in elegant serif letters on a [deep green] background with a thin gold border, and the name "[name]" in small capitals underneath. 1:1.</pre>
<h3>Website and LinkedIn banners (prompts 11 and 12)</h3>
<h4>11. Website hero image</h4>
<pre>A wide website hero image for a [logistics company]: a row of [delivery trucks] on a highway at sunrise, framed wide with empty sky on the left for headline text, realistic photograph, 16:9.</pre>
<h4>12. LinkedIn banner</h4>
<pre>A wide LinkedIn profile banner, about four times as wide as it is tall, for a [chartered accountant]: abstract navy background with fine gold lines forming a subtle rising chart, calm and professional, empty space on the left third. No text.</pre>
<p>Check the platform's current banner size before you export. Ratios change, so confirm them in the app rather than from memory.</p>
<h3>Industry visuals (prompts 13 to 16)</h3>
<h4>13. Restaurant</h4>
<pre>A photograph of a [thali] served on a [steel plate] at a [family restaurant table] in warm evening light, framed from slightly above, appetising and realistic, with natural steam.</pre>
<p>If the image is for a menu or a delivery app, it must look like what the customer actually receives.</p>
<h4>14. Property</h4>
<pre>A realistic exterior illustration of a [low-rise residential building] with [balconies and a small garden] at golden hour, in the style of an architect's impression.</pre>
<p>Label it "artist's impression" wherever you use it. Use real photographs for any property that exists.</p>
<h4>15. Clinic</h4>
<pre>A calm, abstract image for a [dental clinic] website: soft blue and white shapes suggesting a smile and clean light. No people, no close-ups of teeth, no text.</pre>
<p>Do not use AI images as before-and-after results or as patient photos, and follow your profession's advertising rules.</p>
<h4>16. Factory</h4>
<pre>A brochure-style illustration of a [clean modern packaging unit] with conveyor belts and workers in safety gear, bright and organised, wide shot.</pre>
<p>Say it is an illustration. Do not present it as a photograph of your own plant.</p>
<h3>Hiring and festive (prompts 17 and 18)</h3>
<h4>17. Job post banner</h4>
<pre>A banner for a job post: a bright, welcoming [office] with an empty desk, a laptop and a small plant, morning light, space on the right for text. No people. 16:9.</pre>
<h4>18. Festive greeting</h4>
<pre>A greeting graphic for [Diwali]: a [brass diya] and [marigold garlands] on a dark green background with gold sparkles, calm and elegant, with empty space in the centre for the message "[exact message]". Square 1:1.</pre>
<h3>Fix-up prompts (use as follow-ups)</h3>
<pre>Keep everything exactly the same, but change [the headline colour to gold].</pre>
<pre>Make the text larger and keep the layout.</pre>
<pre>The headline must read exactly: "[exact headline]". Fix only the text.</pre>
<pre>Make three variations with different backgrounds. Keep the [product] unchanged.</pre>
<pre>Remove [the object]. Keep everything else the same.</pre>
<h3>Check before you publish</h3>
<ul>
<li>Read every word in the image. Misspellings are the most common fault.</li>
<li>Check hands, small objects and logos. Do not use an AI-made logo as your final mark without a designer's check and a trademark search.</li>
<li>Product images must match the real product.</li>
<li>Where an image shows something that does not exist as real (a building, a plant, a result), label it as an illustration.</li>
<li>Check the tool's terms and the platform's rules before using images in ads.</li>
</ul>
<p><strong>On this page:</strong> <a href="#chatgpt">ChatGPT photo editing prompts</a> · <a href="#gemini">Gemini and Nano Banana photo prompts</a> · <a href="/playbooks/ai-image-upscale-prompt-without-changing-face">image prompt that does not change the face</a> · <a href="/guides/how-to-make-ai-videos-for-business#prompts">AI video prompts for business</a></p>`,
    faqs: [
      ['Can ChatGPT edit a photo I upload?', 'Yes, in chats where image creation and uploads are available on your plan and in your region. OpenAI\'s help says you can upload images and generate images inside a project. Paste one prompt and ask for the next change in a follow-up. Compare each result with the original. Checked 8 December 2026.'],
      ['What is Nano Banana?', 'It is Google\'s name for the image model in the Gemini app. On 8 December 2026 Google announced Nano Banana 3 there, with custom styles and more precise edits. Use the version your app shows, and the Gemini section above.'],
      ['How do I write a good AI image prompt?', 'Name the subject, the action, the setting, the framing and the style, then the use and the size. Google\'s image notes, checked 8 December 2026, use that order. For an edit, say what stays before what changes.'],
      ['Why did the face change, and how do I stop it?', 'Image models rebuild the picture, so they can redraw features. Start with what must stay the same, change one thing, and compare with the original. The image-quality prompt linked in the ChatGPT section is written for this.'],
      ['Which size should I ask for?', 'A practical start is 1:1 for a feed post, 4:5 for a tall post or poster, 9:16 for a story, and 16:9 for a wide banner. Platforms change sizes, so check the current size in the app before you export.'],
      ['Can I use these images in ads and listings?', 'You are responsible for the final image. A product photo must still match the real product, an illustration of a place should be labelled, and the tool\'s terms and the platform\'s rules apply. When in doubt, use the original photo.'],
    ],
    related: [
      { label: 'Image prompt that does not change the face', href: '/playbooks/ai-image-upscale-prompt-without-changing-face' },
      { label: 'How to make AI videos for your business', href: '/guides/how-to-make-ai-videos-for-business' },
      { label: 'ChatGPT prompt shortcuts', href: '/playbooks/chatgpt-prompt-shortcuts' },
      { label: 'AI prompt library', href: '/resources/ai-prompt-library-for-business' },
      { label: 'Make a simple poster or flyer', href: '/tools/ai-jobs/make-a-simple-poster-or-flyer' },
      { label: 'Write product descriptions', href: '/tools/ai-jobs/write-product-or-service-descriptions' },
    ],
  },
];
