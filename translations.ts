export type Language = 'en' | 'my';

export const translations = {
  en: {
    hero: {
      title: 'Bring anything',
      life: 'life',
      subtitle: 'Gemini sees the code in everything. Drop in an old map, a floor plan, a diagram, or a doodle, and watch it turn into a working interactive experience instantly.',
      labels: {
        patent: 'PATENT',
        game: 'GAME',
        data: 'DATA',
        app: 'APP'
      }
    },
    input: {
      placeholder: "Describe what you're bringing to life...",
      dropText: 'Drop your artifact here',
      generating: 'Bringing to life...',
      generate: 'Bring to life',
      upload: 'Upload image or PDF'
    },
    history: {
      archive: 'Archive',
      restore: 'Restore',
      upload: 'Upload previous artifact'
    },
    preview: {
      processing: 'System Processing...',
      constructing: 'Constructing Environment',
      interpreting: 'Interpreting visual data...',
      analyzing: 'Analyzing visual inputs',
      patterns: 'Identifying UI patterns',
      logic: 'Generating functional logic',
      compiling: 'Compiling preview',
      new: 'New',
      compare: 'Compare with Original',
      export: 'Download as Web App (HTML)',
      close: 'Close Preview',
      previewMode: 'Preview Mode',
      source: 'Input Source',
      pin: 'Set as Default App',
      unpin: 'Unset as Default App',
      share: 'Share'
    },
    cycling: [
      "a napkin sketch",
      "a chaotic whiteboard",
      "a game level design",
      "a sci-fi interface",
      "a diagram of a machine",
      "an ancient scroll"
    ]
  },
  my: {
    hero: {
      title: 'အရာရာကို',
      life: 'အသက်ဝင်စေပါ',
      subtitle: 'Gemini က အရာရာတိုင်းရဲ့ ကုဒ်ကို မြင်နိုင်ပါတယ်။ မြေပုံဟောင်း၊ အဆောက်အဦးပုံစံ၊ ပုံကြမ်း ဒါမှမဟုတ် ပုံဆွဲထားတာတွေကို ထည့်လိုက်ရုံနဲ့ ချက်ချင်း အပြန်အလှန် အသုံးပြုနိုင်တဲ့ အတွေ့အကြုံတစ်ခုအဖြစ် ပြောင်းလဲပေးမှာပါ။',
      labels: {
        patent: 'မူပိုင်ခွင့်',
        game: 'ဂိမ်း',
        data: 'ဒေတာ',
        app: 'အက်ပ်'
      }
    },
    input: {
      placeholder: 'သင် အသက်ဝင်စေချင်သည့် အရာကို ဖော်ပြပါ...',
      dropText: 'ဤနေရာတွင် ထည့်ပါ',
      generating: 'အသက်ဝင်အောင် ဖန်တီးနေသည်...',
      generate: 'အသက်ဝင်စေပါ',
      upload: 'ပုံ သို့မဟုတ် PDF တင်ပါ',
      dragDrop: 'ဖိုင်များကို ဆွဲထည့်ပါ',
      tap: 'ဖိုင်တင်ရန် နှိပ်ပါ'
    },
    history: {
      archive: 'မှတ်တမ်း',
      restore: 'ပြန်ဖွင့်ပါ',
      upload: 'ယခင် Artifact ကို တင်ပါ'
    },
    preview: {
      processing: 'လုပ်ဆောင်နေပါသည်...',
      constructing: 'ပတ်ဝန်းကျင် ဖန်တီးနေသည်',
      interpreting: 'ရုပ်ပုံဒေတာများကို အဓိပ္ပာယ်ဖွင့်ဆိုနေသည်...',
      analyzing: 'မြင်ကွင်းဒေတာများကို စစ်ဆေးနေသည်',
      patterns: 'UI ပုံစံများကို ဖော်ထုတ်နေသည်',
      logic: 'လုပ်ဆောင်ချက်ဆိုင်ရာ လော့ဂျစ်များ ဖန်တီးနေသည်',
      compiling: 'အစမ်းကြည့်ရှုရန် စုစည်းနေသည်',
      new: 'အသစ်',
      compare: 'မူရင်းနှင့် နှိုင်းယှဉ်ပါ',
      export: 'Web App အဖြစ် ဒေါင်းလုဒ်လုပ်ရန်',
      close: 'ပိတ်မည်',
      previewMode: 'အစမ်းကြည့်ရှုမှု',
      source: 'မူရင်းဖိုင်',
      pin: 'အက်ပ်ကို မူလအက်ပ်အဖြစ် သတ်မှတ်ရန်',
      unpin: 'မူလအက်ပ်အဖြစ်မှ ပြန်ဖြုတ်ရန်',
      share: 'မျှဝေမည်'
    },
    cycling: [
      "ပုံကြမ်းတစ်ခုကို",
      "ဝှိုက်ဘုတ်ပေါ်က ပုံကို",
      "ဂိမ်းဒီဇိုင်းတစ်ခုကို",
      "အဆင့်မြင့် အင်တာဖေ့တစ်ခုကို",
      "စက်ပစ္စည်းပုံစံတစ်ခုကို",
      "ရှေးဟောင်းပေမူတစ်ခုကို"
    ]
  }
};
