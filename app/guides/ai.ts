// AI for business guides (checked 8 Dec 2026 against OpenAI, Anthropic, Google and Microsoft help pages).
import type { Guide } from './content';

const updated = '2026-12-08';
const byline = 'founder-team' as const;
const note = '<p><em>Product facts on this page were checked against the vendors\' own pages on 8 December 2026. Menus and plan limits change. This is general guidance, not a ranking, and it lists no prices.</em></p>';

export const aiGuides: Guide[] = [
  {
    slug: 'how-to-make-ai-videos-for-business',
    title: 'How to Make AI Videos: Steps and Prompts',
    h1: 'How to make AI videos for your business, step by step',
    description: 'How to make an AI video for your business: six steps, a five-part prompt formula, and 15 copy-paste prompts for products, shops, offices and festive posts.',
    question: 'How do you make an AI video for a business?',
    answer: 'Decide the one job the video does, write one shot as a prompt (camera, subject, action, setting, style), generate several versions, and keep the one where your product or message is accurate. Then add text, voice and your logo in a normal editor, and check the clip against the real product before you post it.',
    date: updated,
    updated,
    tags: ['AI for business', 'Video'],
    minutes: 12,
    byline,
    file: '/downloads/guides/how-to-make-ai-videos-for-business.txt',
    faqs: [
      ['How do I make an AI video without a paid plan?', 'Most video tools offer a free tier with limits and a paid plan. Check the tool\'s current plan page for length, watermark and how many clips you can make. This guide does not list prices. Start with one short shot so you can test before you commit.'],
      ['How long can an AI video be?', 'Length limits differ by tool and plan, and they change. Google DeepMind\'s Veo examples include short clips of a few seconds. Write one shot, then join clips in an editor if you need a longer film.'],
      ['How do I keep my product the same?', 'Start from a real product photo with an image-to-video prompt, say the shape, colour, label and logo must not change, and generate several versions. Keep the one that matches the product. The image-to-video prompt is in the library on this page.'],
      ['What is a good AI video prompt?', 'One shot in five parts: camera, subject, action, setting, and style with light. Name concrete details. One camera move and one or two actions. The formula and 15 examples are on this page.'],
      ['Can I add text and a voice?', 'Add text and your logo in a video editor, because text drawn inside the video is often wrong. Google DeepMind\'s Veo guide says Veo can generate dialogue and that you can name the sounds you want. Other tools differ. Checked 8 December 2026.'],
      ['Can I make a video from a photo?', 'Yes. That is image-to-video: upload the photo, describe only the camera move and the motion, and say the product must stay as it is. Google Flow is one place Google offers for trying Veo this way. Menu names change.'],
      ['Are AI videos allowed in ads?', 'Check the ad platform\'s rules and local advertising rules before you run one. The product, label and any claim must be accurate, and do not fake a customer testimonial or a person\'s face or voice.'],
    ],
    next: {
      eyebrow: 'PROMPTS',
      title: 'The prompts are on this page.',
      text: 'Scroll to the library, or download the plain text file. The photo library is the other half of the same cluster.',
      primary: { label: 'Photo and image prompts', href: '/playbooks/chatgpt-photo-editing-prompts' },
      secondary: { label: 'Talk to Bizgenix AI', href: '/contact?intent=custom#contact-form' },
    },
    html: `<h2 id="steps">Six steps</h2>
<ol>
<li><strong>Pick the job.</strong> One video, one job: show the product, welcome a visitor, or mark a festival. If you need three jobs, make three clips.</li>
<li><strong>Write one shot.</strong> Camera, subject, action, setting, style and light. The <a href="#prompts">prompt library on this page</a> has the formula and 15 examples.</li>
<li><strong>Generate several versions.</strong> Keep the one where the product, place or message is accurate. Discard the rest.</li>
<li><strong>Check it.</strong> Label, shape, colour, hands, and any text the model drew.</li>
<li><strong>Edit.</strong> Add your logo, offer text and voice in a normal editor. Do not ask the video model to draw the words.</li>
<li><strong>Publish.</strong> Follow the platform's rules on labelling AI video, especially for ads.</li>
</ol>
<h2>Which kind of video</h2>
<div class="tableWrap"><table>
<thead><tr><th>Kind</th><th>What it is for</th><th>What to watch</th></tr></thead>
<tbody>
<tr><td>Text to video</td><td>A shot you describe from scratch: a shop opening, a festive still, b-roll</td><td>The model invents the scene. Do not use it as proof of a real place or product.</td></tr>
<tr><td>Image to video</td><td>Your own product photo or shop photo, with a small camera move</td><td>Say the product must not change, then compare every frame with the photo.</td></tr>
<tr><td>A person speaking to camera</td><td>An explainer, if your tool offers a talking presenter</td><td>Use only a face and voice you have rights to. Do not imitate a real customer.</td></tr>
<tr><td>Edit a video you already filmed</td><td>Cut a talk or a shop walk-through into shorter posts</td><td>That is editing, not generation. See <a href="/tools/ai-jobs/repurpose-one-long-video-or-talk-into-many-posts">repurpose one long video</a>.</td></tr>
</tbody></table></div>
<p>Google DeepMind's Veo prompt guide, checked 8 December 2026, covers framing, subject, action, location, style, light, dialogue and sound. The same guide links to Google Flow as a place to try Veo. Menu names in Flow change, so look for text-to-video or an image used as the start frame.</p>
<h2>A first video in about 30 minutes</h2>
<ol>
<li>Photograph the product on a plain background, in good light, label readable.</li>
<li>Paste this into ChatGPT or Claude, with the photo attached if the chat accepts it:</li>
</ol>
<pre>Look at this product photo. Write one image-to-video prompt for a 9:16 clip. Camera: slow push-in. Motion: a soft sweep of light. Say that the shape, colour, label and logo must not change. Under 60 words. Do not invent a feature the photo does not show.</pre>
<ol start="3">
<li>Open the video tool, upload the same photo, paste the prompt, and generate three versions.</li>
<li>Pick the version that still looks like your product. Add the offer line and logo in your editor.</li>
</ol>
<p>The worked ChatGPT and Google Flow path, with its own prompt, is the <a href="/playbooks/ai-product-video-ad-chatgpt-google-flow">product video playbook</a>. Still images to start from are in the <a href="/playbooks/chatgpt-photo-editing-prompts">photo and image prompt library</a>.</p>
<h2>Prompts to start</h2>
<h3>One product shot</h3>
<pre>Slow push-in close-up of a [product] on a [surface]. A thin ribbon of light crosses the label. Soft studio light, shallow depth of field, vertical 9:16. The product's shape, colour and label stay as described: [one sentence].</pre>
<h3>From your photo</h3>
<pre>Animate this photo. Keep the product exactly as in the image. Camera: slow push-in. Motion: [a soft sweep of light]. Background unchanged. Short clip, vertical 9:16.</pre>
<h2>Add voice, text and a logo</h2>
<p>Put the headline, the offer line and the logo on in an editor. Text drawn by the video model is often wrong. If the tool can speak, DeepMind's Veo guide says you can give characters specific lines; write those words in quotation marks and listen to them before you publish. Many tools have no speech at all. Check yours.</p>
<h2>Free and paid access</h2>
<p>Tools differ. Some let you try a short clip without paying, then limit length, resolution or how many clips you can make. Check the tool's current plan page. This page does not list prices, and a free clip is not a promise that the result is accurate.</p>
<h2>Checklist before you post</h2>
<ul>
<li>The product matches the real one: shape, colour, label, logo.</li>
<li>No warped hands, no text that is not yours, no object that changes mid-clip.</li>
<li>You are not showing a shop, plant, property or result you do not have.</li>
<li>No fake testimonial, and no real person's face or voice without consent.</li>
<li>The platform's ad rules, if you will pay to promote it, allow this clip.</li>
</ul>
<h2 id="prompts">AI video prompts for business</h2>
<p>The prompts below follow the same five parts. One shot per prompt. The copy-ready file at the end of this page contains every prompt.</p>
<h3>The five-part formula</h3>
<p>Google DeepMind's Veo prompt guide, checked on 8 December 2026, asks you to cover the shot framing and camera motion, the subject, the action, the location, the style and the light, and dialogue or sound when the tool makes audio. The five parts below are a practical order for that list. Other text-to-video tools respond to the same kind of description.</p>
<div class="tableWrap"><table>
<thead><tr><th>Part</th><th>What to write</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Camera</td><td>Shot size, angle, movement</td><td>slow push-in close-up</td></tr>
<tr><td>Subject</td><td>Who or what is in the frame, with detail</td><td>a matte black steel water bottle</td></tr>
<tr><td>Action</td><td>What happens</td><td>a ribbon of light sweeps across the label</td></tr>
<tr><td>Setting</td><td>Where and when</td><td>on a dark slate surface, in a studio</td></tr>
<tr><td>Style and light</td><td>The look and mood</td><td>soft studio light, shallow depth of field, premium commercial</td></tr>
<tr><td>Sound (only if your tool makes audio)</td><td>Dialogue, effects, music</td><td>a soft click, quiet ambient music</td></tr>
</tbody></table></div>
<h3>Four rules</h3>
<ol>
<li>One shot per clip. Need more than one scene? Make several clips.</li>
<li>Concrete beats clever. Name colours, materials, ages and the time of day.</li>
<li>Say what you want, not what you do not want. Write "an empty street", not "no cars".</li>
<li>Start with the camera and the subject. DeepMind's own examples put the shot size first.</li>
</ol>
<h3>12 prompts for business videos</h3>
<p>Replace anything in [square brackets]. Add your logo, text and voice in a normal video editor afterwards, because text generated inside video is unreliable.</p>
<h4>1. Product reveal</h4>
<pre>Slow push-in close-up of a [matte black stainless-steel water bottle] standing on a [dark slate surface]. A thin ribbon of light sweeps across the bottle, revealing its texture and logo. Soft studio lighting, deep shadows, shallow depth of field, premium commercial style. Vertical 9:16.</pre>
<h4>2. Food</h4>
<pre>Overhead shot slowly pushing in on a [steaming plate of paneer butter masala] with naan on a [rustic wooden table]. Steam rises and a hand sprinkles fresh coriander. Warm restaurant lighting, rich colour, shallow focus.</pre>
<h4>3. Shop opening</h4>
<pre>Wide eye-level shot of a [neat clothing store] in the morning. A staff member turns the sign to "open" and straightens a display. Bright natural light through the front windows, clean modern look, gentle handheld movement.</pre>
<h4>4. Clinic reception (no patients)</h4>
<pre>Medium shot of an empty, bright [clinic reception desk] with a tidy waiting area, a receptionist's hands arranging a notebook, soft daylight, calm blue-and-white colours, slow dolly in.</pre>
<h4>5. Factory floor</h4>
<pre>Tracking shot at waist height along a clean [packaging line]. Boxes move steadily along the conveyor and a worker in a safety vest and helmet checks one. Bright overhead industrial light, realistic documentary style.</pre>
<h4>6. Property exterior</h4>
<pre>Slow aerial shot rising in front of a [modern three-storey apartment building] at golden hour, balconies lit warmly, landscaped entrance, clear sky, realistic.</pre>
<h4>7. D2C unboxing</h4>
<pre>Top-down shot of hands opening a [kraft-paper box] on a [white table] and lifting out a [skincare bottle]. Tissue paper rustles. Soft daylight, clean minimal style.</pre>
<h4>8. Finance office</h4>
<pre>Medium over-the-shoulder shot of an accountant at a tidy desk reviewing a [spreadsheet on a laptop] beside a notepad and a cup of tea. Soft window light, calm professional mood, slow pan right.</pre>
<h4>9. New-joiner welcome</h4>
<pre>Medium two-shot of a manager shaking hands with a new employee at an office entrance, both smiling, a welcome board behind them with no readable text. Bright warm office light, friendly corporate style.</pre>
<h4>10. Festive greeting</h4>
<pre>Close-up of a hand lighting a [brass diya] among marigold flowers on a [rangoli-decorated floor]. The flame flickers in warm golden light, shallow depth of field. Slow pull-back to reveal the decorated entrance of a home, peaceful and festive. Leave empty space at the top of the frame for text.</pre>
<h4>11. Founder's desk b-roll</h4>
<pre>Slow orbit around a [founder's desk] with a laptop, notebook and coffee, and a window showing a city skyline at dusk. Warm desk-lamp light, shallow depth of field, cinematic.</pre>
<h4>12. Delivery</h4>
<pre>Tracking shot following a [delivery rider] on a scooter along a [busy lane], then handing a parcel to a smiling customer at a doorstep. Bright afternoon light, realistic, handheld energy.</pre>
<h3>Turn your product photo into a video (image to video)</h3>
<h4>13. Image to video</h4>
<pre>Animate this photo. Keep the product exactly as in the image: its shape, colour, label and logo must not change. Camera: slow push-in. Motion: [a soft sweep of light across the surface]. The background stays the same. Short clip, vertical 9:16.</pre>
<p>For the full ChatGPT plus Google Flow workflow, see <a href="/playbooks/ai-product-video-ad-chatgpt-google-flow">how to make a product video ad with ChatGPT and Google Flow</a>. The step-by-step version is <a href="#steps">how to make AI videos for your business</a>.</p>
<h3>Ask ChatGPT or Claude to write the prompt</h3>
<h4>14. Meta-prompt</h4>
<pre>I run a [type of business] in [city]. I want a short video prompt for [name of AI video tool] for [purpose, for example an Instagram reel for our festive offer]. Write three prompts, each for one shot only, in this order: camera, subject, action, setting, style and light. Name colours, materials and the time of day. Describe what is in the frame, not what is missing. Keep each under 80 words. Then tell me which one to try first and why.</pre>
<h3>Plan a four-clip ad</h3>
<h4>15. Storyboard</h4>
<pre>Plan a four-shot video ad for [product]. For each shot give: the shot number, camera, subject, action, setting, and style and light. Also give one fixed sentence that describes the product exactly, which I will paste into every shot so it looks the same each time. Shots: 1 a wide opening that shows the setting, 2 a hero close-up of the product, 3 the product being used in real life, 4 an ending frame with empty space for my logo and offer text. Each shot has one camera move and one or two actions.</pre>
<h3>Keep your product or character consistent</h3>
<ul>
<li>Paste the same one-sentence description of the product into every prompt.</li>
<li>Upload the same reference image to every clip if your tool allows it.</li>
<li>Reuse the same light and style words, so the clips cut together.</li>
<li>Generate three to five versions of each shot and keep the one that shows the product most accurately.</li>
</ul>
<h3>Check before you publish</h3>
<ul>
<li>Does the product look like your product, with the right label, shape and colour? If not, regenerate.</li>
<li>Look for warped hands, odd text on signs and objects that change between frames.</li>
<li>Add on-screen text and calls to action in your editor, not in the prompt.</li>
<li>Do not use AI footage to show a property, plant or product that does not exist as if it were real.</li>
<li>Do not create fake customer testimonials or reviews, and do not copy a real person's face or voice without their consent.</li>
<li>Check the platform's rules about labelling AI-generated video before running it as an ad.</li>
</ul>
<p><strong>Also see:</strong> <a href="/playbooks/chatgpt-photo-editing-prompts#ai-image-prompts">AI image prompts for business</a> · <a href="/playbooks/ai-product-video-ad-chatgpt-google-flow">product video with Google Flow</a> · <a href="/tools/ai-jobs/make-a-simple-poster-or-flyer">poster or flyer</a> · <a href="/tools/ai-jobs/plan-a-festive-or-seasonal-campaign">festive campaign</a></p>
<h2>Disclosure and consent</h2>
<p>Say the video is AI-made where a viewer would reasonably think it is real footage, and wherever the platform asks you to. A festive graphic is a different case from a customer review. When you are unsure, label it.</p>
${note}`,
  },
  {
    slug: 'claude-vs-chatgpt-vs-gemini-for-business',
    title: 'Claude vs ChatGPT vs Gemini for Business',
    h1: 'Claude vs ChatGPT vs Gemini for business: how to choose for your work',
    description: 'Claude, ChatGPT and Gemini compared by the jobs a business owner does: writing, numbers, documents, images and team use. How to test them on your own work.',
    question: 'Which of Claude, ChatGPT and Gemini should a business use?',
    answer: 'Use the one that fits the jobs you do every week and the tools you already open, then test all three on three of your own tasks before you decide. The table below is a set of facts from each vendor\'s pages, checked on 8 December 2026. It is not a ranking.',
    date: updated,
    updated,
    tags: ['AI for business', 'Comparison'],
    minutes: 8,
    byline,
    faqs: [
      ['Which is better for business?', 'Neither this page nor a vendor page can answer that for your work. Run the 60-minute test below on three tasks you already do. Keep the tool that needed the least correction.'],
      ['Can I use more than one?', 'Yes. Many owners draft in one and check numbers or files in another. Keep one place for the standing instructions so the team is not maintaining three copies of the same background.'],
      ['Which is easier for beginners?', 'All three are a chat box. The one you will actually open is the one already next to your files: Gemini if you live in Google Workspace, Copilot if you live in Excel, and either Claude or ChatGPT if you are starting from a blank chat. Try one job for a week before you add a second tool.'],
      ['Which works with Google Workspace or Microsoft 365?', 'Gemini sits in the side panel of Gmail, Docs, Sheets, Slides, Drive, Chat and Calendar on Google Workspace plans that include it, and Gemini Notebook works from sources you upload. Copilot in Excel edits the workbook on Windows and the web. ChatGPT projects can take Google Drive and Slack links as sources. Claude has a connector directory; check whether the app you need is listed. Checked 8 December 2026.'],
      ['Do I need to pay?', 'Each has a free way in, with limits, and paid plans. Claude\'s free accounts can create up to five projects. ChatGPT projects are available to signed-in users, with a lower file limit on the free plan. Check each vendor\'s current plan page. This guide does not list prices.'],
    ],
    next: {
      eyebrow: 'GO DEEPER',
      title: 'Set up the one you kept.',
      text: 'The Claude page is the setup for Projects. The ChatGPT page is the setup for Projects and the custom GPT change.',
      primary: { label: 'Claude for business', href: '/resources/complete-claude-ai-guide' },
      secondary: { label: 'How owners use the three tools', href: '/resources/complete-claude-ai-guide' },
    },
    html: `<h2>Read this as a test, not a verdict</h2>
<p>Claude, ChatGPT and Gemini can all draft, summarise and argue a point. They differ in where they sit (a separate chat, inside Google Workspace, inside Excel) and in what you can attach. Pick from the job, then test. A longer Claude-centred guide is the <a href="/resources/complete-claude-ai-guide">free Claude guide</a>. The setup for ChatGPT, Claude and Gemini is <a href="/resources/complete-claude-ai-guide">how business owners use the three</a>. Words such as "agent" and "project" are in the <a href="/resources/ai-dictionary-for-business-owners">AI dictionary for business owners</a>.</p>
<h2>By the job, from each vendor's own pages</h2>
<p>Checked 8 December 2026. Where a cell says "check the app", the public page did not support a firmer line.</p>
<div class="tableWrap"><table>
<thead><tr><th>Job</th><th>Claude</th><th>ChatGPT</th><th>Gemini</th></tr></thead>
<tbody>
<tr><td>Writing and replies</td><td>Chat, plus project instructions that apply only inside that project. Account instructions apply to every chat.</td><td>Chat, plus custom instructions. Project instructions override them inside a project.</td><td>Chat, and on Workspace plans, Help me write in Gmail and Docs, and a side panel in those apps.</td></tr>
<tr><td>Long documents</td><td>A Project holds its own chats and a knowledge base of files you upload. Free accounts can create up to five projects. A newer projects experience is in beta, so the screen may differ.</td><td>A Project holds chats, files and instructions for ongoing work such as writing, research and planning.</td><td>Gemini Notebook, on Workspace, works from sources you upload. The consumer Gemini app is a separate chat.</td></tr>
<tr><td>Numbers and sheets</td><td>Upload a sheet and ask for a check. Claude does not edit the Excel file in place from the chat.</td><td>Upload a sheet to a project. ChatGPT does not replace Excel.</td><td>Gemini in Sheets can help organise a table on Workspace plans. Copilot in Excel, from Microsoft, edits the workbook: formulas, charts and PivotTables, on Windows and the web.</td></tr>
<tr><td>Images and video</td><td>You can upload images for Claude to read. This page does not claim Claude generates images or video. Check the current app.</td><td>OpenAI's project help lists image generation as a tool inside projects, and you can upload images. This page does not claim a current video feature. Check the app.</td><td>Nano Banana is Google's image model in the Gemini app. Google announced Nano Banana 3 there on 8 December 2026. Veo is Google's video model; DeepMind's prompt guide links it to the Gemini app and to Google Flow.</td></tr>
<tr><td>Working as a team</td><td>Classic projects can be shared on Team and Enterprise plans. Anthropic says the new beta projects cannot be shared.</td><td>Project sharing is available on Free, Go, Plus, Pro, Business, Enterprise and Edu, with limits that depend on the plan. Workspace admins can restrict it.</td><td>Google Workspace with Gemini is an organisation account: side panel, Gems for repeat jobs, and admin controls. A personal Gemini account is not the same thing.</td></tr>
<tr><td>Connected to your other tools</td><td>Claude publishes a directory of connectors. Confirm the one you need is listed before you plan around it.</td><td>Project sources can include Google Drive files or folders and Slack channels, on a private project. Other connections depend on the apps your account can add.</td><td>Inside Workspace apps by design. Extra connectors in Workspace Gemini are for reading other services, not for changing them, according to Google's help.</td></tr>
</tbody></table></div>
<h2>A 60-minute test</h2>
<ol>
<li>Pick three tasks from last week: a customer reply, a long document, and a sheet with a formula or a variance.</li>
<li>Paste the same background and the same ask into Claude, ChatGPT and Gemini. Remove names and account numbers first.</li>
<li>Score each result yourself: did it follow the facts you gave, did you have to correct numbers, and could a colleague reuse the instructions?</li>
<li>Keep the tool that won two of the three. Note the job the other tool did better, if any, and use it only for that job.</li>
</ol>
<p>If you want the model to argue with itself before you decide, the <a href="/playbooks/llm-council-prompt">LLM Council prompt</a> is one way to do that inside a single chat.</p>
<h2>Team and data questions to ask before you roll it out</h2>
<ul>
<li>Who may paste client or employee data, and who checks the output?</li>
<li>Is "improve the model" on? OpenAI says that setting can allow Free, Plus and Pro content, including projects, to be used for training. Business, Enterprise, Edu and ChatGPT for Healthcare workspaces are excluded by default.</li>
<li>For Claude, read the data settings on your plan rather than assuming a default. This page does not claim a training rule Anthropic's page did not state in the sections checked.</li>
<li>For Workspace Gemini, Google's admin pages describe enterprise-grade controls and say submissions are not used to train models. Confirm that on your own edition before you rely on it.</li>
</ul>
${note}`,
  },
  {
    slug: 'ai-for-excel',
    title: 'AI for Excel: Formulas, Cleaning, Reports',
    h1: 'AI for Excel: formulas, data cleaning and monthly reports, with prompts',
    description: 'How to use ChatGPT, Claude or Copilot with Excel: write formulas, clean messy data, build a report, and check the result. Copy-paste prompts.',
    question: 'How do you use AI with Excel?',
    answer: 'Describe the columns, paste three sample rows with fake data, say the result you want, and ask for the formula plus a way to check it. Use ChatGPT, Claude or Copilot in Excel, then re-add the totals yourself before anyone relies on the sheet.',
    date: updated,
    updated,
    tags: ['AI for business', 'Excel'],
    minutes: 8,
    byline,
    faqs: [
      ['Which AI can work with Excel?', 'Copilot in Excel works inside the workbook and can add formulas, charts and PivotTables, on Windows and Excel for the web, according to Microsoft\'s help checked on 8 December 2026. ChatGPT and Claude can read a sheet you upload and write a formula you paste back. Android Excel\'s Copilot is chat only, on that same Microsoft page.'],
      ['How do I turn Copilot on in Excel?', 'Microsoft\'s help says to use the Copilot icon in Excel, on a plan that includes it. This page does not list which licence that is, because the names change. If you do not see the icon, check your Microsoft 365 plan rather than this guide.'],
      ['Should I paste the whole workbook?', 'No. Delete or replace columns you do not need the model to see: PAN, Aadhaar, bank accounts, customer phone numbers, salaries. Three sample rows are enough for a formula. Put the formula on the real file yourself.'],
      ['Can the formula be wrong?', 'Yes. Models mis-count rows, pick the wrong column and invent functions. Re-add one total by hand, and try the formula on a row you already know the answer to.'],
      ['Does this replace a monthly MIS?', 'No. It can draft a formula or a commentary. The pack itself is the monthly MIS format, and the figures still come from Tally or your books.'],
    ],
    next: {
      eyebrow: 'THE PACK',
      title: 'Put the numbers in a fixed monthly format.',
      text: 'Nine pages, with a free Excel template. AI can draft the commentary after the totals are checked.',
      primary: { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
      secondary: { label: 'Free Excel template', href: '/resources/monthly-mis-report-format-excel' },
    },
    html: `<h2>Three jobs</h2>
<ol>
<li><strong>Formulas.</strong> You know the result you want. The model writes XLOOKUP, INDEX and MATCH, or a check column.</li>
<li><strong>Cleaning.</strong> Duplicates, broken dates, names in one cell, odd amounts.</li>
<li><strong>A summary.</strong> What changed, in plain words, after you have checked the totals. That commentary belongs on a <a href="/guides/monthly-mis-report-format">monthly MIS</a>, not in the chat alone.</li>
</ol>
<p>Microsoft's Copilot in Excel help, checked 8 December 2026, says Copilot edits the workbook with Excel's own tools: formulas, charts, PivotTables, sorting and filters, on Windows and the web. ChatGPT and Claude sit outside the file: you upload a sample and paste the formula back. Use whichever you already have. The pattern below is the same.</p>
<h2>The prompt pattern</h2>
<pre>I have an Excel sheet. Columns: [names, in order]. Here are 3 sample rows, with fake data: [paste].
I want: [the result, in one sentence].
Give me the formula for cell [address], explain it in one paragraph, and give me one check I can do by hand on row 2.
Do not invent columns that are not in the list.</pre>
<h2>Twelve prompts</h2>
<h3>1. XLOOKUP instead of a guess</h3>
<pre>Sheet "Rates" has GSTIN in column A and the GST rate in column C. On sheet "Bills", the GSTIN is in B2. Write an XLOOKUP that returns the rate, and show the IFNA message "rate not found". Explain what breaks if there are two rows for the same GSTIN.</pre>
<h3>2. INDEX and MATCH, for older Excel</h3>
<pre>Same layout as above, but this PC does not have XLOOKUP. Write INDEX and MATCH for the rate, with a clear error if the GSTIN is missing. One formula only.</pre>
<h3>3. A pivot-style summary, in formulas</h3>
<pre>Columns: Month, Customer, Amount. Write SUMIFS formulas that total Amount by Customer for [month]. Then say how I would do the same thing with a PivotTable, in four steps, without creating the pivot for me.</pre>
<h3>4. Duplicates</h3>
<pre>Column A is invoice number, column B is GSTIN. Write a formula that flags a row when the same invoice number and GSTIN already appear above it. Tell me the one case this formula will miss.</pre>
<h3>5. Dates that arrived as text</h3>
<pre>Column A has dates as text in DD-MM-YYYY, and a few as DD/MM/YYYY. Write a formula that returns a real Excel date, and list the values it will fail on.</pre>
<h3>6. Split a full name</h3>
<pre>Column A is "First Last" or "First Middle Last". Write formulas for the first name and the last name. Say what happens to a single-word name.</pre>
<h3>7. GST rate lookup</h3>
<pre>I will paste a list of HSN codes and the rate I believe applies. Do not tell me the rate from memory. Write a formula that looks the rate up on my "Rates" sheet, and a second column that says "check" when the sheet has no row for that HSN.</pre>
<h3>8. Ageing buckets</h3>
<pre>Column D is the invoice date, column E is the amount still unpaid, and today is in cell G1. Write formulas for buckets 0-30, 31-60, 61-90 and over 90. Use the same day-count a receivables ageing report would. Flag anything I should not treat as a legal due date.</pre>
<h3>9. Variance commentary</h3>
<pre>Here are this month and last month for eight lines: [paste labels and two numbers each]. Write one sentence per line on what changed. If a line moved by less than I would notice, say "flat". Do not explain a cause I did not give you.</pre>
<h3>10. MIS summary</h3>
<pre>These are the twelve headline numbers for a monthly MIS: [paste]. Write a half-page note for the owner: what changed, what looks odd, and three questions for the accounts team. No adjectives about performance. Missing numbers stay marked "missing".</pre>
<h3>11. Check a formula already in the file</h3>
<pre>This formula is in C2: [paste]. Columns are [list]. Explain what it does in plain words, name one input that would make it wrong, and give me a hand-check using the sample row.</pre>
<h3>12. A blank template</h3>
<pre>Design a one-sheet Excel layout for [job: weekly collections]. List the column headers in order, which cells are typed and which are formulas, and one check row at the bottom. Do not fill it with sample customers.</pre>
<h2>Take the sensitive columns out first</h2>
<p>Before you paste, delete PAN, Aadhaar, bank account numbers, card numbers, phone numbers and salaries, or replace them with fake values. Three rows are enough to prove a formula. The real file stays on your computer. Copilot in Excel can see the workbook you have open, so the same rule applies there: do not ask it about a sheet you would not hand to an outsider.</p>
<h2>Check the maths</h2>
<ul>
<li>Re-add one column with a calculator or with Excel's status-bar sum.</li>
<li>Run the formula on a row whose answer you already know.</li>
<li>GST rates and due dates come from the notification or the portal, not from the chat. For the monthly match of books to GSTR-2B, use the <a href="/guides/gstr-2b-vs-purchase-register-reconciliation">GSTR-2B reconciliation guide</a> and the <a href="/tools/gst-reconciliation">GST reconciliation tool</a>.</li>
<li>Ageing for follow-up is the <a href="/tools/receivables-aging">receivables ageing tool</a>. A formula is not a reminder that was sent.</li>
</ul>
<p>Related reading: <a href="/guides/mis-report-in-tally">MIS report in Tally</a>, <a href="/resources/monthly-mis-report-format-excel">the free MIS Excel template</a>, <a href="/tools/ai-jobs/read-the-weekly-numbers-in-5-minutes">read the weekly numbers</a> and <a href="/tools/ai-jobs/categorise-bank-statement-lines">categorise bank statement lines</a>. For a practice, the next page is <a href="/guides/ai-for-chartered-accountants">AI for chartered accountants</a>.</p>
${note}`,
  },

];
