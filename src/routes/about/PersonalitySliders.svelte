<script>
    // Components
    import Card from "#lib/components/Card.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    import SliderDisplay from "#lib/components/SliderDisplay.svelte";
</script>

<!-- sliders -->
<SliderDisplay color="#036" header="Introverted 🢀🢂 Extroverted" value="47">
    <p>I'm working on being more extroverted and trying to talk some more :)</p>
</SliderDisplay>
<SliderDisplay color="#840" header="Disorganized 🢀🢂 Organized" value="67">
    <p>I organize things in a disorganized way</p>
</SliderDisplay>
<SliderDisplay color="#050" header="No risks 🢀🢂 I take risks" value="7">
    <p>I cant even take a wrong turn before i feel like i have ruined something honestly</p>
</SliderDisplay>
<SliderDisplay color="#008" header="Morning person 🢀🢂 Night owl"
value="100" styleSlider="width:105%">
    <p>
        You could offer me 1 thousand dollars or the ability to never <span class="hint">sleep</span> and be perfectly fine and im choosing the latter.
        I do still prefer light mode way over dark mode though
    </p>
</SliderDisplay>
<SliderDisplay color="#860" header="Minimalist (Simplicity) 🢀🢂 Granular (Power User)" value="75">
    <p>
        I don't like clutter, but having everything meaningful available at a finger-tip is VERY nice.
        I enjoy options menus that have every meaningful option i could want organized into nice categories and subcategories.
        If you thought this was about like home design or something then that also kinda applies, i dont like messy stuff
        but having everything out yet organized is nice for me
    </p>
</SliderDisplay>
<SliderDisplay color="#073" header="Follow the Manual 🢀🢂 Experimental" value="47">
    <p>I Like to mess with things, but mostly within the constraints of what people have documented</p>
</SliderDisplay>
<SliderDisplay color="#287" header="Polite, hints at things 🢀🢂 Blunt & direct speech" value="69">
    <p>I will be honest most of the time unless its like actually really rude or inappropriate to do so</p>
</SliderDisplay>
<SliderDisplay color="#02a" header="Individual 🢀🢂 Collaboration" value="62">
    <p>
        Id say i like doing big projects with a lot of people, i just struggle with learning a brand new
        way of working or working without a good plan
    </p>
</SliderDisplay>
<SliderDisplay color="#934" header="Secretive 🢀🢂 Open" value="47">
    <p>
        I usually post a lot about what i do and who i am, but some things are too personal.
        I have been opening some more doors recently though (i take more real-life pictures) which is nice
    </p>
</SliderDisplay>
<SliderDisplay color="#415" header="Older Tech 🢀🢂 Newer Tech" value="50">
    <p>
        I honestly don't know what level i am on this, but i dont usually try most new tech.
        Most of it is pretty expensive and single-use, or treats you like garbage (excessive advertisements &amp; subscriptions).
        I at least dont hold onto 16 year old Windows versions like <i>some</i> people do
    </p>
</SliderDisplay>
<SliderDisplay color="#400" header="Wholesome humor 🢀🢂 Dark humor" value="72">
    <p>Mostly mixes with really stupid humor like YTPs but i find less humor in actually painful / horrible things</p>
</SliderDisplay>
<SliderDisplay color="#128" header="Planned 🢀🢂 Spontaneous" value="31">
    <p>I really need plans, i cannot just get told the same-day to meet up somewhere or ill freak out</p>
</SliderDisplay>
<SliderDisplay color="#523" header="Manages time badly 🢀🢂 Manages time well"
value="-683" styleSlider="width:107%;transform:translateX(-7%)">
    <p>I have actual things to work on other than this website and yet i still made like 67 of these sliders</p>
</SliderDisplay>
<SliderDisplay color="#255" header="Lurker 🢀🢂 Chatter" value="47">
    <p>I will lurk in some project chats and just look at what people say unless something pokes out for me to respond to it</p>
</SliderDisplay>
<SliderDisplay color="#612" header="No Culture 🢀🢂 Cultural & Traditional" value="25">
    <p>
        I really don't like saying that I don't connect with my culture, since I do.
        But it's never felt like a huge part of myself. It wouldn't be one of the first ten things
        that I would think of mentioning when someone asked about myself. It's also
        one of the reasons why I haven't mentioned anything specific about religion so far.
        I wouldn't want to lose my culture, but I don't have any push or need to do anything with it.
    </p>
</SliderDisplay>
<SliderDisplay color="#902" header="I think im normal 🢀🢂 I think im weird" value="82">
    <p>I am probably very weird, not sure if i should be proud of that or not. I dont think i share many things in common with most people</p>
</SliderDisplay>

<style>
    .hint {
        text-decoration: underline dotted;
        cursor: help;
    }
</style>
