const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Simple Sentences
    {
      tcId: 'Pos_Fun_001',
      name: 'Pleasant',
      input: 'mama gedhara yanavaa',
      expected: 'මම ගෙදර යනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'Simple food request',
      input: 'oyaata kohomadha?',
      expected: 'ඔයාට කොහොමද?',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_003',
      name: 'Going home statement',
      input: 'api heta enavaa',
      expected: 'අපි හෙට එනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Compound Sentences
    {
      tcId: 'Pos_Fun_004',
      name: 'Two activities connected',
      input: 'mata bath oni',
      expected: 'මට බත් ඔනි',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'Weather condition compound',
      input: 'issarahata yanna',
      expected: 'ඉස්සරහට යන්න',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'S'
    },
    
    // Complex Sentences
    {
      tcId: 'Pos_Fun_006',
      name: 'Conditional complex sentence',
      input: 'api passe kathaa karamu',
      expected: 'අපි පස්සෙ කතා කරමු',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    // Questions
    {
      tcId: 'Pos_Fun_007',
      name: 'Simple question about state',
      input: 'mama dhaen vaeda karanavaa',
      expected: 'මම දැන් වැඩ කරනවා',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_008',
      name: 'Question about time',
      input: 'oyaa enavadha ',
      expected: 'ඔයා එනවද',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Polite question request',
      input: 'karunaakara eeka dhenna',
      expected: 'කරුනාකර ඒක දෙන්න',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    
    // Commands
    {
      tcId: 'Pos_Fun_010',
      name: 'Direct command',
      input: 'harima lassanai',
      expected: 'හරිම ලස්සනෛ',
      category: 'Daily language usage',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_011',
      name: 'Polite command',
      input: 'mata baya naa',
      expected: 'මට බය නා',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    
    // Greetings and Responses
    {
      tcId: 'Pos_Fun_012',
      name: 'Morning greeting',
      input: 'aayuboovan',
      expected: 'ආයුබෝවන්',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_013',
      name: 'Affirmative response',
      input: 'machan mata adha kaaryaalayata yanna thiyenavaa. vaahana thadhabadhaya thiyenavaa nisaa mama poddak pramaadha venna puLuvan.',
      expected: 'මචන් මට අද කාර්යාලයට යන්න තියෙනවා. වාහන තදබදය තියෙනවා නිසා මම පොඩ්ඩක් ප්‍රමාද වෙන්න පුළුවන්.',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Tense Variations
    {
      tcId: 'Pos_Fun_014',
      name: 'Past tense action',
      input: 'karuNaakara mata podi udhavvak karanna puLuvandha? mama meeka harita theerum ganna trayi karanavaa',
      expected: 'කරුණාකර මට පොඩි උදව්වක් කරන්න පුළුවන්ද? මම මේක හරිට තේරුම් ගන්න ට්‍රයි කරනවා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_015',
      name: 'Future tense plan',
      input: 'api heta udhaesana gedhara yamu. passe bath kanna hithamu.',
      expected: 'අපි හෙට උදැසන ගෙදර යමු. පස්සෙ බත් කන්න හිතමු.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    
    // Negations
    {
      tcId: 'Pos_Fun_016',
      name: 'Simple negation',
      input: 'mama dhaen vaeda karanavaa saha passee dhurakaThana aemathumak gannam kiyalaa hithan innee',
      expected: 'මම දැන් වැඩ කරනවා සහ පස්සේ දුරකථන ඇමතුමක් ගන්නම් කියලා හිතන් ඉන්නේ',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_017',
      name: 'Cannot statement',
      input: 'api pasugiya sathiyee sQQchaarayak giyaa saha hari lassanayi kiyalaa hithunaa',
      expected: 'අපි පසුගිය සතියේ සංචාරයක් ගියා සහ හරි ලස්සනයි කියලා හිතුනා',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },
    
    // Plural and Pronouns
    {
      tcId: 'Pos_Fun_018',
      name: 'Plural pronoun usage',
      input: 'adha raesviimak thiyenavaa saha passee thavath raesviimak thiyenavaa',
      expected: 'අද රැස්වීමක් තියෙනවා සහ පස්සේ තවත් රැස්වීමක් තියෙනවා',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'S'
    },
    
    // Word Combinations
    {
      tcId: 'Pos_Fun_019',
      name: 'Common phrase pattern',
      input: 'mata adha poddak nidhimathayi eehema unath mama vaeda karanavaa',
      expected: 'මට අද පොඩ්ඩක් නිදිමතයි ඒහෙම උනත් මම වැඩ කරනවා',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Mixed Language
    {
      tcId: 'Pos_Fun_020',
      name: 'English brand term embedded',
      input: 'karuNaakara issarahata yanna epaa Lamayi innavaa',
      expected: 'කරුණාකර ඉස්සරහට යන්න එපා ළමයි ඉන්නවා',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_021',
      name: 'Place name preservation',
      input: 'kRUthima budhDhiya harahaa lookayee viviDha kSheethravala sidhuvana venaskam apa mavitha karavana suLuyi.',
      expected: 'කෘතිම බුද්ධිය හරහා ලෝකයේ විවිධ ක්ෂේත්‍රවල සිදුවන වෙනස්කම් අප මවිත කරවන සුළුයි.',
      category: 'Names / places / common English words',
      grammar: 'Past tense',
      length: 'S'
    },
    
    // Punctuation
    {
      tcId: 'Pos_Fun_022',
      name: 'Exclamation mark handling',
      input: 'mama adha udhaeesana gedhara innakota vaessa vahinna patan gaththaa. eehema unath mama kaaryaalayata yanna hadhannee. vaahana thadhabadhaya hari amaaru unaa nisaa mama pramaadha unaa. passee kaLamanaakaruta kiyuvaa vaessa saha maarga vaeda nisaa pramaadha unaa kiyalaa. eeka ohu hoDHAtama theerum gaththaa.',
      expected: 'මම අද උදෑසන ගෙදර ඉන්නකොට වැස්ස වහින්න පටන් ගත්තා. ඒහෙම උනත් මම කාර්යාලයට යන්න හදන්නේ. වාහන තදබදය හරි අමාරු උනා නිසා මම ප්‍රමාද උනා. පස්සේ කළමනාකරුට කියුවා වැස්ස සහ මාර්ග වැඩ නිසා ප්‍රමාද උනා කියලා. ඒක ඔහු හොඳටම තේරුම් ගත්තා.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Numbers and Formats
    {
      tcId: 'Pos_Fun_023',
      name: 'Currency amount',
      input: 'api pasugiya maasayee sQQchaarayak sQQviDhaanaya kaLaa. koLaBA, mahanuvara saha nuvaraeLiyata giyaa. Lamayi hari sathutu unaa. kaalaguNaya tikak siithala unaa nisaa uNusum adum gaththaa. mee sQQchaaraya apita harima amathaka novena athdhaekiimak unaa.',
      expected: 'අපි පසුගිය මාසයේ සංචාරයක් සංවිධානය කළා. කොළඹ, මහනුවර සහ නුවරැළියට ගියා. ළමයි හරි සතුටු උනා. කාලගුණය ටිකක් සීතල උනා නිසා උණුසුම් අඩුම් ගත්තා. මේ සංචාරය අපිට හරිම අමතක නොවෙන අත්දැකීමක් උනා.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Medium Length
    {
      tcId: 'Pos_Fun_024',
      name: 'Medium length conversation',
      input: 'kaaryaalayee vaeda godak thibuNaa kiyalaa mama adha hari amaaruven vaeda kaLaa. leeKana, raesviim saha vaarthaa ekama dhavasakata karanna unaa. kaNdaayama hoDHAtama sahaaya dhunnaa. ee nisaa vaeda ikmanata avasan karanna puLuvan unaa.',
      expected: 'කාර්යාලයේ වැඩ ගොඩක් තිබුණා කියලා මම අද හරි අමාරුවෙන් වැඩ කළා. ලේඛන, රැස්වීම් සහ වාර්තා එකම දවසකට කරන්න උනා. කණ්ඩායම හොඳටම සහාය දුන්නා. ඒ නිසා වැඩ ඉක්මනට අවසන් කරන්න පුළුවන් උනා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    }
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Missing space between words',
      input: 'mama adha kaaryaalayata yanna kalin checkk karanna onea',
      expected: 'මම අද කාර්යාලයට යන්න කලින් චෙක්ක් කරන්න ඕනේ',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Joined compound words',
      input: 'Thx machan, oyaata tc kiyannaa',
      expected: 'Thx මචන්, ඔයාට tc කියන්නා',
      category: 'Typographical error handling',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Mixed spacing issues',
      input: 'Rs. 5000/= dhenna puluvandha?',
      expected: 'Rs. 5000/= දෙන්න පුළුවන්ද?',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Line break in sentence',
      input: 'zzz ninda giyaa nisaa dhenna',
      expected: 'zzz නින්ද ගියා නිසා දෙන්න',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Informal slang phrase',
      input: '(o_o) moko venne kiyannako?',
      expected: '(ඔ_ඔ) මොකෝ වෙන්නේ කියන්නකෝ?',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Colloquial expression',
      input: 'mamagedharayanavaasahaeyathzakkaenavaadhabalaninnavaa',
      expected: 'මමගෙදරයනවාසහඑයත්සක්කඑනවාදබලන්නින්නවා',
      category: 'Slang / informal language',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Mixed English with errors',
      input: '1st, 2nd, 3rd, 4th places okkoma thiyanavaa',
      expected: '1st, 2nd, 3rd, 4th ප්ලකෙස් ඔක්කොම තියනවා',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'Abbreviation in sentence',
      input: 'www.google.com ekata gihin search karala balanna',
      expected: 'ව්ව්ව්.ගූග්ලේ.කොම් එකට ගිහින් search කරලා බලන්න',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Question with spacing error',
      input: 'oyaata @ gmail . com ekata email ekak evanna puLuvandha?',
      expected: 'ඔයාට @ ග්මෛල් . කොම් එකට ඉමෙයිල් එකක් එවන්න පුළුවන්ද?',
      category: 'Typographical error handling',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Complex slang statement',
      input: 'mamaadaofficeenneehaehetainnammachanekaiyeevunaaprasnayataayethsorrykiyannaooneemataekaamaathakavunaasaththamatamaekaaiyeeaadhaofficeennapuLuvanvuneehaehaebaeyimanhetaudhaeesanamaenavaasahanimaliththakkamekaivarakarannapromisevenavaaneh...  !!!!!!!!!!  ERROR_CODE_404_NOT_FOUND_SYSTEM_FAILURE_TESTING_1234567890',
      expected: 'මමදඔෆ්ෆිචෙඑන්නෙහෙ හෙතෛන්නම්මචනෙකෛයෙවුනාප්‍රස්නයතආයෙත්සොර්‍රය්කියන්නඔනෙමටඑකාඅමතකවුනාසත්ථමටමඑකා...',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'S'
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'mama gedhara yanavaa',
    partialInput: 'mama gedhar',
    expectedFull: 'මම ගෙදර යනවා',
    category: 'Usability flow',
    grammar: 'Present tense',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
