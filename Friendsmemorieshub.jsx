import React, { useState, useEffect } from 'react';

const FriendsMemoriesHub = () => {
  const [guestbookNotes, setGuestbookNotes] = useState(() => {
    const saved = localStorage.getItem('guestbook-memories');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'You', message: 'Add your first memory here...', rotation: -2 }
    ];
  });

  useEffect(() => {
    localStorage.setItem('guestbook-memories', JSON.stringify(guestbookNotes));
  }, [guestbookNotes]);

  const [newNote, setNewNote] = useState({ name: '', message: '' });
  const [selectedFriend, setSelectedFriend] = useState(null);

  const friends = [
    {
      id: 1,
      name: 'Aneeba',
      initials: 'A',
      color: '#d4a3e3',
      intro: 'The sigma single pt 1',
      note: `You’re one of the rarest people I know because your love exists in actions more than language. And honestly, sometimes that kind of love feels even deeper.

You may not always know how to express things directly, and maybe you think people don’t notice your care unless you say it out loud, but I noticed. I always noticed.

I noticed the way you checked in indirectly. The way you stayed. The way your presence changed when I was upset. The little things you did that probably looked ordinary to everyone else but meant everything to me.

The way you hold my hand while crossing the road without even thinking about it. The way you wait for me when I stop to tie my shoes instead of walking ahead impatiently like most people do. The way you silently make sure I’ve eaten properly. The way you inspect my food like a tiny undercover food detective making sure I’m surviving adequately. The way you fix my dupatta... It sounds so small written down, but love often hides in small things. And yours always did.

You made me feel important in quiet ways. Real ways. Not performative affection. Not loud speeches. Just this constant feeling that somewhere in your heart, you genuinely cared about me. I felt most seen because of you and if i have to pick someone i think cares most about our friendgroup staying forlong is You...You're the strongest link of our group yet the quietest..i blows my mind....And trust me, that feeling reaches people more than perfectly crafted words ever can.

And when we sit together? Life feels peaceful. That’s the simplest way I can explain it. My brain slows down. The noise fades a little. Existing beside you feels safe in this strangely soft way. Like my nervous system recognizes yours and decides it can rest for a while.

You sense my silence too. Even when I try to hide it. You notice when I retreat into myself and gently try pulling me back into conversations, back into people, back into the moment. You never force it harshly. You just quietly refuse to let me disappear completely. Do you even realize how special that is?

There were so many moments where I felt emotionally invisible to the world, but somehow you never made me feel forgotten. Even in silence, your care had weight. That’s such a rare thing.

And sometimes I look at you and wonder what made you this way. What parts of life shaped you into someone who loves so carefully, so cautiously. I know there’s an entire universe inside you that you don’t fully let people see. Stories. Hurt. Versions of yourself you probably folded away quietly somewhere. And I’m not trying to reopen wounds you’ve worked hard to close.

But I do hope someday you let yourself pour out fully.

I hope you become loud with your feelings sometimes. I hope you stop apologizing for taking emotional space. I hope you let yourself speak endlessly about the things living inside your head instead of carrying everything alone like some beautifully composed tragedy.

Because we’ll listen.
I’ll listen.

Trust me when I say this:
people who truly love you will stay for the unfiltered version too.

And if one day at 3 a.m. you suddenly decide to unravel every thought you’ve been holding in for years, I would sit there for a lifetime listening to you talk. Sleep deprived. Half conscious. Probably holding chai. But listening completely.

You became one of my safest people without even realizing it.

And maybe I never properly said this either, but thank you. Thank you for making me feel chosen in small moments. Thank you for making space for me in your life naturally. Thank you for every tiny act of care you probably thought was insignificant. ( btw that was the only note i cried while typing) 

Some people say “I love you” loudly.
You say it in presence.
In consistency.
In remembering.
In staying.

And honestly? That kind of love echoes longer. I seriously love you and i will always be called lali by you...and always transfer your slap to the next person and i hope your abaya stays under my chair for a lifetime :)`,
      quote: '"Yar aap lali ho"',
      photoUrl: '/aneeba.jpg',
      memories: [
        { title: 'First HangOut', icon: '☕' },
        { title: 'Yumto', icon: '🚗' },
        { title: 'Every Competition they won', icon: '🎓' }
      ]
    },
    {
      id: 2,
      name: 'Fareha',
      initials: 'F',
      color: '#e8b5a6',
      intro: 'The playboi havin love issue',
      note: `You know what I think is funny about us? Most people would probably remember lab invigilation as exhausting, repetitive, brain-frying duty. Just endless hours standing around staring at screens answering the same questions.... But somehow with you even standing in those labs became memories I know I’ll carry for years.

And then somehow that turned into "Scrutiny" too. One second we’d be laughing at something absolutely ridiculous like two people sharing one collective malfunctioning brain cell and the next we’d be also laughing on a random calculus joke.... That’s what I think made us different. We existed in extremes so naturally. Chaos and depth. Stupidity and sincerity. Mockery and care. All stitched together somehow into one connection.

You’re genuinely one of the most interesting people I’ve ever met because on the outside you carry yourself like nothing in this world can shake you. Unbothered. Funny. Cool. Walking around like life is just background noise and you’re too emotionally intelligent to let it affect you ....But underneath all that? You feel things deeply. Intensely. Beautifully. You experience life in full volume. Nothing about you is half-hearted. 5 out of 5 on everything you mark...

You’re like an "incessant rushing river". Always moving always carrying emotion, thought, love, anger, dreams, exhaustion all at once. Your happiness glows loudly. Your anger burns loudly. Your love exists loudly even when you don’t say it directly. And I think that’s one of the rarest things about you. You feel everything with your whole soul even when you pretend you don’t.

Maybe that’s why u might get misunderstood sometimes. They only see the surface version. The composed version. The unserious version.. But I got to see the ocean underneath it all. The softness. The overthinking. The care hidden beneath jokes. The way your silence changes when something hurts you. The way you try to protect people even while carrying your own exhaustion quietly.

And every single time I look at you I think your father would be unbelievably proud of the woman you’ve become. Truly. The way you carry yourself the way your mind works the way you care beneath all the chaos the strength you continue to show even when life drains you completely… it reflects good upbringing in the purest most beautiful sense. You genuinely feel like somebody’s prayer walking around in human form.

Because you are genuinely a genius. Like actually. Not in the performative “good grades smart person” way people throw around casually. I mean the real kind of intelligence. And nobody can take that away from you. Ever. Not bad days, not failures, not insecurity, not jobs, not this world constantly trying to reduce people.

I hope you never forget that your worth was never built from achievements alone. Your existence itself carries value. 
Never let a job take your smile away from you. Never let work drain the softness and goofiness out of your spirit or convince you that your worth only exists in performance. You deserve success yes, but never at the cost of yourself. Don’t become someone who forgets how to laugh loudly over dumb things or someone who stops romanticizing tiny moments because adulthood convinced them joy is childish. Protect that part of yourself fiercely.

And yes we’ve fought. There were moments where I doubted things. We’re both dramatic in our own ways honestly.... Sometimes too emotional, sometimes too stubborn, sometimes too loud with our feelings. But some connections survive arguments because the love underneath them is simply bigger than temporary emotions. Certain bonds become stitched into your life too deeply to disappear over misunderstandings.

No matter how annoyed I get, no matter how much we argue, no matter how chaotic things become sometimes… I adore you immensely. Deeply. Loudly.

And if you ever had a son named Nasir I’d probably marry him just so I’d still get to spend time with you 😭

I adore u...More than your phone even.

And considering your attachment to that thing that is basically a legally binding declaration of love.`,
      quote: '"Me No"',
      photoUrl: '/fareha.jpg',
      memories: [
        { title: 'Any moment with Noor', icon: '📚' },
        { title: 'Every Competition they won', icon: '🎵' },
        { title: 'Good food', icon: '🌆' }
      ]
    },
    {
      id: 3,
      name: 'Noor',
      initials: 'N',
      color: '#f0d9b5',
      intro: 'The lid havin attachment issues with playboi',
      note: `Here it comes.

You are genuinely one of the most “me diva energy” chapters of my life. I don’t even know how we went from random interactions to becoming founding members of the emotionally unstable but iconic Pookie Diva Club™ but I’m so glad we did because life became infinitely more entertaining after that

Our conversations are literally a blend of delusion, emotional support, chaos, gossip ,dramatic reactions, random intellectual moments and the dumbest laughs known to mankind. And somehow it works perfectly. You’re the kind of person with whom even silence feels unserious because one glance and suddenly we’re both losing it over the same meme reference without saying a word.

And yes we’ve fought. I’ve shouted at you. I’ve made you cry then later remembered you crying and cried myself because apparently we’re both emotionally unstable by damage and affection at the same time 😭 Then i have cried thinking a girl might hurt you when your kindness gave her a seat...But through all of it the one thing that always stayed was us. Our dynamic. Even knowing some things can’t be undone and probably never fully will be I still think deep down we both learned something important from each other.

You’re someone I’ve experienced beyond friendship too. I’ve seen you lead people. Protect people. Hold things together for everyone else even when you yourself looked exhausted and needed someone to hold you for once. And the way you still managed to pull everything together so gracefully was honestly insane to witness. I’ve genuinely admired your leadership and it’s an honour that I got to be part of that version of your life too.

I think what I love most about us is how naturally easy everything feels. There’s no performance no pretending no trying too hard. Just pure “this is my person and we’re about to say the most unhinged thing imaginable” energy 

There’s genuinely no one else who understands the meme reference I’m about to say in five seconds. No one else I can randomly dump my interests onto . And no one whose eyes sparkle the exact same way mine do whenever we talk about the things we love. We somehow turned ordinary days into cinematic episodes.

You’ve seen me in my weird moods tired moods, overthinking moods, chaotic moods and somehow stayed anyway. That means more than I say out loud because genuine friendships are rare now. Most people know versions of you but very few people know your actual rhythm. You do. And I adore my fellow man-hater gworlie with all my heart 🎀

And the laughs? God. They healed parts of me I didn’t even know were exhausted. There were genuinely days where everything inside me felt heavy and then one stupid conversation with you somehow flipped my entire mood around. That’s a gift by the way. A very rare one.

You’re one of those people I’ll remember forever because you didn’t just exist in my life. You colored it. Loudly, dramatically, sparkly probably covered in pink glitter and reaction memes.

No matter where life takes us a part of my brain will permanently reserve space for “send this to her immediately because she’ll understand the humor.” And I know for a fact every time I find an elite Pinterest sticker or the most niche meme imaginable my first thought will be you. Always.

Long live Shawty. May you always stay exactly the way you are. iconic, loving, dramatic, hilarious, deeply caring and impossible to replace.`,
      quote: '"Maam meine vacations mei AYAASHI ki"',
      photoUrl: '/noor.jpeg',
      memories: [
        { title: 'Race Course rain and lid cake', icon: '📖' },
        { title: 'Yumto', icon: '🏖️' }
      ]
    },
    {
      id: 4,
      name: 'Fiza',
      initials: 'F',
      color: '#d4b5e8',
      intro: 'Im datt bitchhhhh',
      note: 'Pagal ni hoon 4 logon ke liyai likhne ke baad apna b likhoon...',
      quote: '"Muje apne ghar jaana hei "',
      photoUrl: '/fiza.jpg',
      memories: [
        { title: 'Every moment cz we slayed all', icon: '🔥' },
      ]
    },
    {
      id: 5,
      name: 'Faiza',
      initials: 'F',
      color: '#f0d9b5',
      intro: 'The shota bacha who just wanna have fun and hangouts',
      note: `You know what’s funny? Some people enter your life loudly like fireworks and some quietly become part of your emotional architecture. Somehow you became both.

I still remember me asking you how to fill commands on CMD then you randomly asking me things about myself in the parking lot. Then you ordering us pizza and disappearing like some side character with mysterious chigma personality 😭 You used to avoid sitting with us because in some weird way you thought we were all supposed to bond separately and your presence would make us conscious. And now look at us. You became such a vital and integral part of our lives that I genuinely cannot imagine our friend group without you in it anymore.

I don’t think I ever properly told you how much comfort your presence gave me through all the chaos of university life. There are seniors who guide you academically and then there are seniors who accidentally become safe places. You were the second kind. The kind that made hard days feel survivable without even trying.

Also the kind of senior who stresses us out horribly 😭 Like that one time I felt like I finally saw you genuinely enjoying yourself and having fun and my negative face had a hinge that something might go wrong....then suddenly hearing about your accident. It genuinely scared me. It felt like life teasing me after finally giving me a friend I had unknowingly waited years for. And when you drove away with that fainting girl later I felt that same fear all over again. But I think those moments made me realize how much i love you and how badly it would hurt to lose you.

You always carried this calm “it’ll work out” energy even when everything around us looked like it was collapsing in flames. And maybe you never realized it but every little interaction mattered to me. Every random conversation every joke every tiny moment where you made me feel like I belonged there too. Those things stay.

I admire you a lot. Not in some dramatic way but in the deeply human way where someone’s character leaves fingerprints on your life. You made things lighter. Softer. Less terrifying. You made me feel seen in spaces where people usually just exist beside each other without really knowing one another.

And despite all the chaos and laughter I genuinely respect the person you are. You have this quiet strength to you. The kind that never screams for attention but still somehow keeps people together. Like emotional duct tape with elite humour attached 😭

I just wish you’d let us see deeper parts of you the same way you try to get inside our heads and decode all our chaos and drag-paths and emotional nonsense. Be a little less transparent with us sometimes. Let yourself be held too. You’re human before anything else and I don’t think you realize how deeply adored you are. Probably way more than you imagine.

I’m really grateful life crossed our timelines together because some people become memories but some become comfort zones your heart revisits over and over again. You’re one of those people for me.

I hope life gives you everything beautiful. The loud wins the peaceful nights the healed versions of yourself the success you deserve and people who love you as deeply as you make others feel valued.

And years later if someone asks me about university somewhere between all the stress, your name will come up with a smile attached to it. Always.`,
      quote: '"Mei to shota bacha hoon"',
      photoUrl: '/faiza.jpeg',
      memories: [
        { title: 'Yumto cz she spilled tea', icon: '📖' },
        { title: 'Race Course cz we got drenched', icon: '🏖️' }
      ]
    },
  ];

  const extraMemories = [
    { url: '/20231123_095559.jpg', caption: 'That morning glow' },
    { url: '/3.jpeg', caption: 'Three is a company' },
    { url: '/IMG-20250104-WA0031.jpg', caption: 'New year vibes' },
    { url: '/IMG-20250213-WA0090 (1).jpg', caption: 'A special day' },
    { url: '/IMG-20250222-WA0009.jpg', caption: 'The gang' },
    { url: '/IMG-20250222-WA0028.jpg', caption: 'Coffee & Conversations' },
    { url: '/IMG-20250222-WA0190.jpg', caption: 'Laughter everywhere' },
    { url: '/IMG-20250222-WA0315.jpg', caption: 'Perfect lighting' },
    { url: '/fiza.jpg', caption: 'Weekend getaway' },
    { url: '/IMG-20250222-WA0577.jpg', caption: 'Smiles' },
    { url: '/IMG-20251219-WA0147.jpg', caption: 'Winter memories' },
    { url: '/Snapchat-1264871210.jpg', caption: 'Filters and fun' },
    { url: '/Snapchat-2050102847.jpg', caption: 'Snap streak' },
    { url: '/Snapchat-509076812.jpg', caption: 'Crazy moments' },
    { url: '/Snapchat-913663691.jpg', caption: 'Just us' },
    { url: '/girlsground.jpeg', caption: 'The ground team' },
    { url: '/goofy.jpeg', caption: 'Stay goofy' },
    { url: '/ground.jpeg', caption: 'Back to basics' },
    { url: '/sports.jpeg', caption: 'Game day' },
    { url: '/us.jpeg', caption: 'You & Me' },
    { url: '/usall.jpeg', caption: 'The whole crew' },
    { url: '/usfront.jpeg', caption: 'Front and center' }
  ];

  const addNote = (e) => {
    e.preventDefault();
    if (newNote.name.trim() && newNote.message.trim()) {
      setGuestbookNotes([
        {
          id: Date.now(),
          name: newNote.name,
          message: newNote.message,
          rotation: Math.random() * 6 - 3
        },
        ...guestbookNotes
      ]);
      setNewNote({ name: '', message: '' });
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          .crew-card:hover {
            transform: translateY(-10px) scale(1.02) !important;
            box-shadow: 0 15px 40px rgba(0, 212, 255, 0.2) !important;
            border-color: #00d4ff !important;
          }
          .photo-container:hover {
            transform: scale(1.03) rotate(1deg);
          }
          .photo-container:hover .photo-overlay {
            opacity: 1 !important;
          }
          .timeline-items::-webkit-scrollbar {
            height: 6px;
          }
          .timeline-items::-webkit-scrollbar-thumb {
            background: rgba(0, 212, 255, 0.4);
            border-radius: 10px;
          }
          .memory-hub-btn:hover {
            background: #00d4ff !important;
            color: #0a192f !important;
            transform: translateY(-2px);
          }
          .note-card:hover {
            transform: translateY(-5px) rotate(0deg) !important;
            box-shadow: 0 10px 20px rgba(0, 212, 255, 0.2) !important;
          }
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 25, 47, 0.9);
            backdrop-filter: blur(10px);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            animation: fadeIn 0.3s ease;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .modal-content {
            background: #112240;
            padding: 40px;
            border-radius: 20px;
            max-width: 600px;
            width: 100%;
            position: relative;
            border: 1px solid rgba(0, 212, 255, 0.3);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
            max-height: 80vh;
            overflow-y: auto;
          }
          .close-modal {
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            color: #8892b0;
            font-size: 24px;
            cursor: pointer;
            transition: color 0.2s;
          }
          .close-modal:hover {
            color: #00d4ff;
          }
        `}
      </style>
      {/* Film grain texture overlay */}
      <div style={styles.grain}></div>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Our Story in Moments</h1>
        <p style={styles.heroSubtitle}>A collection of memories with the people who made it unforgettable</p>
        <div style={styles.decorativeDots}>
          <span style={{ ...styles.dot, left: '10%', top: '20%' }}></span>
          <span style={{ ...styles.dot, left: '85%', top: '30%' }}></span>
          <span style={{ ...styles.dot, left: '15%', top: '70%' }}></span>
          <span style={{ ...styles.dot, left: '80%', top: '65%' }}></span>
        </div>
      </section>

      {/* Friends Gallery */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>The Crew</h2>
        <div style={styles.crewGrid}>
          {friends.map((friend) => (
            <div
              key={friend.id}
              style={styles.crewCard}
              className="crew-card"
              onClick={() => setSelectedFriend(friend)}
            >
              <div
                style={{
                  ...styles.avatar,
                  background: friend.photoUrl
                    ? `url(${friend.photoUrl}) center/cover no-repeat`
                    : `linear-gradient(135deg, ${friend.color}, ${friend.color}dd)`
                }}
              >
                {!friend.photoUrl && friend.initials}
              </div>
              <h3 style={styles.crewName}>{friend.name}</h3>
              <p style={styles.crewNote}>{friend.intro}</p>
              <div style={styles.viewNoteBtn}>Read Story →</div>
            </div>
          ))}
        </div>
      </section>

      {/* Friend Modal */}
      {selectedFriend && (
        <div className="modal-overlay" onClick={() => setSelectedFriend(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedFriend(null)}>×</button>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{
                ...styles.avatar,
                width: '120px',
                height: '120px',
                background: selectedFriend.photoUrl
                  ? `url(${selectedFriend.photoUrl}) center/cover no-repeat`
                  : `linear-gradient(135deg, ${selectedFriend.color}, ${selectedFriend.color}dd)`
              }}></div>
              <h2 style={{ ...styles.sectionTitle, margin: '10px 0', fontSize: '32px' }}>{selectedFriend.name}</h2>
              <div style={{ color: '#00d4ff', fontSize: '14px', marginBottom: '20px', fontStyle: 'italic' }}>
                {selectedFriend.quote}
              </div>
            </div>
            <div style={{
              color: '#ccd6f6',
              lineHeight: '1.8',
              fontSize: '16px',
              background: 'rgba(10, 25, 47, 0.5)',
              padding: '20px',
              borderRadius: '10px',
              borderLeft: '4px solid #00d4ff'
            }}>
              {selectedFriend.note || "No note added yet..."}
            </div>
          </div>
        </div>
      )}

      {/* Memory Timeline */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Memory Timeline</h2>
        <div style={styles.timeline}>
          {friends.map((friend) => (
            <div key={friend.id} style={styles.timelineGroup}>
              <h3 style={styles.timelineGroupTitle}>{friend.name}'s memories</h3>
              <div style={styles.timelineItems} className="timeline-items">
                {friend.memories.map((memory, idx) => (
                  <div
                    key={idx}
                    style={{
                      ...styles.timelineItem,
                      transform: `translateX(${idx * 8}px)`
                    }}
                  >
                    <div style={{ ...styles.timelineMarker, background: friend.color }}></div>
                    <p style={styles.timelineTitle}>{memory.icon} {memory.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Wall */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Photo Wall</h2>
        <div style={styles.photoWall}>
          {extraMemories.map((photo, idx) => (
            <div key={idx} style={styles.photoContainer} className="photo-container">
              <img src={photo.url} alt={photo.caption} style={styles.photo} />
              <div style={styles.photoOverlay} className="photo-overlay">
                <span>{photo.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Memory Notes / Guestbook */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>What We've Said</h2>

        {/* Add Note Form */}
        <div style={styles.formContainer}>
          <form onSubmit={addNote} style={styles.form}>
            <input
              type="text"
              placeholder="Your name"
              value={newNote.name}
              onChange={(e) => setNewNote({ ...newNote, name: e.target.value })}
              style={styles.input}
            />
            <textarea
              placeholder="Write a memory, a moment, or a thought..."
              value={newNote.message}
              onChange={(e) => setNewNote({ ...newNote, message: e.target.value })}
              style={styles.textarea}
            />
            <button type="submit" style={styles.submitBtn}>Pin Memory</button>
          </form>
        </div>

        {/* Notes Display */}
        <div style={styles.notesWall}>
          {guestbookNotes.map((note) => (
            <div
              key={note.id}
              style={{
                ...styles.noteCard,
                transform: `rotate(${note.rotation}deg)`
              }}
              className="note-card"
            >
              <p style={styles.noteName}>{note.name}</p>
              <p style={styles.noteMessage}>{note.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>Made with 💙 and uncountable shades of blue</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    background: '#0a192f',
    backgroundAttachment: 'fixed',
    backgroundImage: `
      radial-gradient(circle at 20% 30%, rgba(10, 25, 47, 1) 0%, rgba(17, 34, 64, 0.9) 100%),
      url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300d4ff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
    `,
    minHeight: '100vh',
    paddingBottom: '60px',
    position: 'relative',
    overflowX: 'hidden',
    color: '#ccd6f6'
  },
  grain: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `url("data:image/svg+xml,%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%")`,
    opacity: 0.05,
    pointerEvents: 'none',
    zIndex: 1
  },

  // Hero Section
  hero: {
    textAlign: 'center',
    padding: '120px 20px 80px',
    position: 'relative',
    zIndex: 2
  },
  heroTitle: {
    fontSize: '72px',
    fontWeight: '800',
    background: 'linear-gradient(to right, #00d4ff, #0072ff, #00d4ff)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 15px 0',
    letterSpacing: '-2px',
    animation: 'gradientMove 5s linear infinite'
  },
  heroSubtitle: {
    fontSize: '20px',
    color: '#8892b0',
    margin: 0,
    fontWeight: '400',
    maxWidth: '600px',
    margin: '0 auto'
  },
  decorativeDots: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    pointerEvents: 'none'
  },
  dot: {
    position: 'absolute',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#d4a3e3',
    opacity: 0.6
  },

  // Section Container
  section: {
    maxWidth: '1000px',
    margin: '80px auto',
    padding: '0 20px',
    position: 'relative',
    zIndex: 2
  },
  sectionTitle: {
    fontSize: '48px',
    fontWeight: '700',
    color: '#ccd6f6',
    margin: '0 0 60px 0',
    textAlign: 'center',
    position: 'relative'
  },

  // Crew Grid
  crewGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '30px',
    marginBottom: '40px'
  },
  crewCard: {
    background: 'rgba(17, 34, 64, 0.7)',
    padding: '40px 20px',
    borderRadius: '16px',
    textAlign: 'center',
    border: '1px solid rgba(0, 212, 255, 0.1)',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    backdropFilter: 'blur(10px)',
    cursor: 'pointer'
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    margin: '0 auto 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    fontWeight: 'bold',
    color: 'white',
    boxShadow: '0 4px 15px rgba(212, 163, 227, 0.3)',
    border: '3px solid white',
    overflow: 'hidden'
  },
  crewName: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#ccd6f6',
    margin: '0 0 10px 0'
  },
  crewNote: {
    fontSize: '15px',
    color: '#8892b0',
    margin: '0 0 20px 0',
    lineHeight: '1.6',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    minHeight: '3em'
  },
  viewNoteBtn: {
    color: '#00d4ff',
    fontSize: '14px',
    fontWeight: '600',
    marginTop: '10px',
    transition: 'letter-spacing 0.2s'
  },
  memoryPreview: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginTop: '15px'
  },
  memoryBadge: {
    fontSize: '12px',
    background: 'rgba(212, 163, 227, 0.2)',
    padding: '6px 10px',
    borderRadius: '20px',
    color: '#5a4a6b',
    fontFamily: "'Segoe UI', sans-serif"
  },

  // Timeline
  timeline: {
    marginTop: '40px'
  },
  timelineGroup: {
    marginBottom: '50px'
  },
  timelineGroupTitle: {
    fontSize: '18px',
    color: '#5a4a6b',
    margin: '0 0 20px 0',
    fontWeight: '500',
    fontFamily: "'Segoe UI', sans-serif"
  },
  timelineItems: {
    display: 'flex',
    gap: '20px',
    overflowX: 'auto',
    paddingBottom: '15px',
    scrollBehavior: 'smooth'
  },
  timelineItem: {
    minWidth: '160px',
    background: 'rgba(255, 255, 255, 0.6)',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid rgba(212, 163, 227, 0.2)',
    position: 'relative',
    transition: 'all 0.3s ease'
  },
  timelineMarker: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    marginBottom: '10px',
    boxShadow: '0 0 0 3px rgba(255, 255, 255, 0.8)'
  },
  timelineTitle: {
    fontSize: '14px',
    color: '#5a4a6b',
    margin: '8px 0 0 0',
    fontWeight: '500',
    fontFamily: "'Segoe UI', sans-serif"
  },

  // Photo Wall
  photoWall: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '15px',
    padding: '20px 0'
  },
  photoContainer: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    height: '240px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    cursor: 'pointer'
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'linear-gradient(transparent, #0a192f)',
    padding: '40px 20px 20px',
    color: 'white',
    fontSize: '14px',
    opacity: 0,
    transition: 'opacity 0.3s ease',
    display: 'flex',
    alignItems: 'flex-end',
    fontWeight: '500'
  },

  // Form & Notes
  formContainer: {
    marginBottom: '50px'
  },
  form: {
    background: 'rgba(17, 34, 64, 0.5)',
    padding: '40px',
    borderRadius: '20px',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    backdropFilter: 'blur(10px)'
  },
  input: {
    padding: '15px 20px',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    borderRadius: '8px',
    fontSize: '16px',
    background: '#0a192f',
    color: '#ccd6f6',
    transition: 'border-color 0.2s',
    '&:focus': {
      outline: 'none',
      borderColor: '#00d4ff'
    }
  },
  textarea: {
    padding: '15px 20px',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    borderRadius: '8px',
    fontSize: '16px',
    minHeight: '120px',
    resize: 'vertical',
    background: '#0a192f',
    color: '#ccd6f6',
    transition: 'border-color 0.2s'
  },
  submitBtn: {
    padding: '15px 30px',
    background: 'transparent',
    border: '1px solid #00d4ff',
    borderRadius: '8px',
    color: '#00d4ff',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },

  // Notes Wall
  notesWall: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '30px'
  },
  noteCard: {
    background: 'rgba(17, 34, 64, 0.8)',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(0, 212, 255, 0.2)',
    position: 'relative',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(8px)'
  },
  noteName: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#00d4ff',
    margin: '0 0 12px 0',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  noteMessage: {
    fontSize: '15px',
    color: '#ccd6f6',
    margin: 0,
    lineHeight: '1.6',
    fontStyle: 'italic'
  },

  // Footer
  footer: {
    textAlign: 'center',
    padding: '40px 20px',
    position: 'relative',
    zIndex: 2
  },
  footerText: {
    color: '#8b7a9a',
    fontSize: '14px',
    margin: 0,
    fontFamily: "'Segoe UI', sans-serif"
  }
};

export default FriendsMemoriesHub;