/* ============================================================
   ASTRONOMYICAL
   NAME + DOB + BIRTH TIME + BIRTH PLACE
   AI ASTROLOGY WEBSITE

   ONLY 4 USER DETAILS:
   1. Name
   2. Date of Birth
   3. Birth Time
   4. Birth Place

   Gemini model fallback:
   3.7 Flash
   3.6 Flash
   3.5 Flash
   3.5 Flash-Lite
   3.1 Flash-Lite
   ============================================================ */


/* ============================================================
   🔑 GEMINI API KEY
   ============================================================

   ONLY PUT YOUR API KEY HERE.

   Example:

   const GEMINI_API_KEY = "AIzaSyXXXXXXXXXXXX";

   ============================================================ */

const GEMINI_API_KEY =
    "AQ.Ab8RN6IuaEf0OOBTai9x6hwjRSNcItF6m2U0xcfNC3VMJO4KwQ";


/* ============================================================
   GEMINI MODELS
   ============================================================

   If one model fails, the next model is automatically tried.
   ============================================================ */

const GEMINI_MODELS = [

    "gemini-3.7-flash",

    "gemini-3.6-flash",

    "gemini-3.5-flash",

    "gemini-3.5-flash-lite",

    "gemini-3.1-flash-lite"

];


/* ============================================================
   LANGUAGE
   ============================================================ */

let currentLanguage = "English";


/* ============================================================
   GET ELEMENTS
   ============================================================ */

const astroForm =
    document.getElementById("astroForm");

const nameInput =
    document.getElementById("name");

const dobInput =
    document.getElementById("dob");

const birthTimeInput =
    document.getElementById("birthTime");

const birthPlaceInput =
    document.getElementById("birthPlace");

const analyzeBtn =
    document.getElementById("analyzeBtn");

const buttonText =
    document.getElementById("buttonText");

const loading =
    document.getElementById("loading");

const loadingText =
    document.getElementById("loadingText");

const result =
    document.getElementById("result");

const errorBox =
    document.getElementById("errorBox");

const englishBtn =
    document.getElementById("englishBtn");

const malayalamBtn =
    document.getElementById("malayalamBtn");

const newReadingBtn =
    document.getElementById("newReadingBtn");


/* ============================================================
   HIDE UNNECESSARY QUESTIONS
   ============================================================

   The old HTML contains:
   - Nakshatra
   - Rashi
   - Gender

   We don't need them anymore.

   This automatically hides them even if the old HTML
   still contains those fields.
   ============================================================ */

function hideExtraQuestions() {

    const extraIds = [

        "nakshatra",
        "rashi",
        "gender"

    ];


    extraIds.forEach(
        function(id) {

            const element =
                document.getElementById(id);


            if (!element) {
                return;
            }


            const field =
                element.closest(".field");


            if (field) {

                field.style.display =
                    "none";

            }

        }
    );

}


/* Run immediately */

hideExtraQuestions();


/* ============================================================
   LANGUAGE BUTTONS
   ============================================================ */

if (englishBtn) {

    englishBtn.addEventListener(
        "click",
        function() {

            currentLanguage =
                "English";

            englishBtn.classList.add(
                "active"
            );

            if (malayalamBtn) {

                malayalamBtn.classList.remove(
                    "active"
                );

            }

        }
    );

}


if (malayalamBtn) {

    malayalamBtn.addEventListener(
        "click",
        function() {

            currentLanguage =
                "Malayalam";

            malayalamBtn.classList.add(
                "active"
            );

            if (englishBtn) {

                englishBtn.classList.remove(
                    "active"
                );

            }

        }
    );

}


/* ============================================================
   FORM SUBMIT
   ============================================================ */

if (astroForm) {

    astroForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            hideError();


            const userData =
                collectUserData();


            const valid =
                validateUserData(
                    userData
                );


            if (!valid) {

                return;

            }


            if (
                !GEMINI_API_KEY ||
                GEMINI_API_KEY ===
                "PASTE_YOUR_GEMINI_API_KEY_HERE"
            ) {

                showError(
                    "Gemini API key ചേർത്തിട്ടില്ല. script.js-ന്റെ മുകളിൽ GEMINI_API_KEY-ൽ നിങ്ങളുടെ API key ചേർക്കുക."
                );

                return;

            }


            startLoading();


            try {

                const aiResult =
                    await askGeminiWithFallback(
                        userData
                    );


                stopLoading();


                displayResult(
                    aiResult,
                    userData
                );

            }

            catch (error) {

                stopLoading();


                console.error(
                    "Astronomyical Error:",
                    error
                );


                showError(
                    getFriendlyError(
                        error
                    )
                );

            }

        }
    );

}


/* ============================================================
   COLLECT ONLY 4 DETAILS
   ============================================================ */

function collectUserData() {

    return {

        name:
            nameInput
                ? nameInput.value.trim()
                : "",

        dateOfBirth:
            dobInput
                ? dobInput.value
                : "",

        birthTime:
            birthTimeInput
                ? birthTimeInput.value
                : "",

        birthPlace:
            birthPlaceInput
                ? birthPlaceInput.value.trim()
                : "",

        language:
            currentLanguage,

        currentDate:
            getTodayDate()

    };

}


/* ============================================================
   VALIDATE
   ============================================================ */

function validateUserData(
    data
) {

    if (!data.name) {

        showError(
            "പേര് നൽകുക."
        );

        if (nameInput) {
            nameInput.focus();
        }

        return false;

    }


    if (!data.dateOfBirth) {

        showError(
            "Date of Birth നൽകുക."
        );

        if (dobInput) {
            dobInput.focus();
        }

        return false;

    }


    if (!data.birthTime) {

        showError(
            "Birth Time നൽകുക."
        );

        if (birthTimeInput) {
            birthTimeInput.focus();
        }

        return false;

    }


    if (!data.birthPlace) {

        showError(
            "Birth Place നൽകുക."
        );

        if (birthPlaceInput) {
            birthPlaceInput.focus();
        }

        return false;

    }


    return true;

}


/* ============================================================
   GEMINI FALLBACK SYSTEM
   ============================================================ */

async function askGeminiWithFallback(
    userData
) {

    let lastError =
        null;


    for (
        let i = 0;
        i < GEMINI_MODELS.length;
        i++
    ) {

        const model =
            GEMINI_MODELS[i];


        updateLoadingText(
            "Connecting to Gemini " +
            model.replace(
                "gemini-",
                ""
            ) +
            "..."
        );


        try {

            console.log(
                "Trying Gemini model:",
                model
            );


            const result =
                await callGemini(
                    model,
                    userData
                );


            console.log(
                "Successful Gemini model:",
                model
            );


            return result;

        }

        catch (error) {

            lastError =
                error;


            console.warn(
                "Model failed:",
                model,
                error
            );


            /*
               Continue to the next model.
            */

        }

    }


    throw new Error(
        "All Gemini models failed. Last error: " +
        (
            lastError &&
            lastError.message
                ? lastError.message
                : "Unknown API error"
        )
    );

}


/* ============================================================
   CALL ONE GEMINI MODEL
   ============================================================ */

async function callGemini(
    model,
    userData
) {

    const endpoint =
        "https://generativelanguage.googleapis.com/v1beta/models/" +
        model +
        ":generateContent?key=" +
        encodeURIComponent(
            GEMINI_API_KEY
        );


    const prompt =
        createAstrologyPrompt(
            userData
        );


    const requestBody = {

        contents: [

            {

                role: "user",

                parts: [

                    {
                        text: prompt
                    }

                ]

            }

        ],

        generationConfig: {

            responseMimeType:
                "application/json"

        }

    };


    const response =
        await fetch(
            endpoint,
            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(
                        requestBody
                    )

            }
        );


    /*
       If model is unavailable / quota / etc,
       throw and fallback will try next model.
    */

    if (!response.ok) {

        let errorMessage =
            "Gemini request failed: " +
            response.status;


        try {

            const errorData =
                await response.json();


            if (
                errorData &&
                errorData.error &&
                errorData.error.message
            ) {

                errorMessage =
                    errorData.error.message;

            }

        }

        catch (e) {

            // Ignore JSON parse error.

        }


        throw new Error(
            errorMessage
        );

    }


    const apiData =
        await response.json();


    const text =
        extractGeminiText(
            apiData
        );


    if (!text) {

        throw new Error(
            "Gemini returned an empty response."
        );

    }


    return parseAIResponse(
        text
    );

}


/* ============================================================
   ASTROLOGY PROMPT
   ============================================================ */

function createAstrologyPrompt(
    data
) {

    const languageInstruction =
        data.language === "Malayalam"

            ? `
IMPORTANT LANGUAGE:
Write the complete user-facing result in
natural Malayalam.

You may keep technical names such as:
Nakshatra, Rashi, Sun Sign, etc. in English
inside parentheses when useful.

Do not write broken or overly formal Malayalam.
Use simple, beautiful Malayalam that a normal
Indian user can easily understand.
`

            : `
IMPORTANT LANGUAGE:
Write the complete user-facing result in clear,
natural English.
`;


    return `

You are the AI assistant of a website called
"ASTRONOMYICAL".

This website provides a traditional Hindu/Vedic
astrology inspired reading using the user's:

1. Name
2. Date of Birth
3. Birth Time
4. Birth Place

The user should NOT need to provide:
- Gender
- Nakshatra
- Rashi
- Zodiac sign
- Any other information.

You must work from the four details above.

USER INFORMATION

Name:
${data.name}

Date of Birth:
${data.dateOfBirth}

Birth Time:
${data.birthTime}

Birth Place:
${data.birthPlace}

Current Date:
${data.currentDate}

${languageInstruction}


============================================================
IMPORTANT ACCURACY RULES
============================================================

This is a traditional astrology interpretation.

Do NOT claim that astrology is scientifically proven.

Do NOT make frightening or guaranteed predictions.

Never say that a death, accident, serious disease,
disaster or other major event is certain to happen.

Do not invent an exact Nakshatra or Rashi if you
cannot reliably calculate it.

If exact Vedic chart calculation cannot be performed
from the information available, clearly describe it
as an approximate or traditional interpretation.

The reading should feel personal, useful, positive
and balanced.

The monthly prediction must be for the current month
and current year.

Use wording such as:
"traditional astrology suggests..."
"this may indicate..."
"you may experience..."
"this interpretation points toward..."

Do NOT tell the user that they need to enter
Nakshatra, Rashi or Gender.

============================================================
NAME MEANING
============================================================

Give the likely meaning of the person's name.

If the name has multiple origins or meanings,
mention that briefly instead of inventing certainty.

Give:
- English meaning
- Malayalam meaning

============================================================
ASTROLOGY
============================================================

Based on the birth details, provide:

- Nakshatra
- Rashi
- Sun Sign
- Element

If exact calculation is unavailable,
say "Approximate / Traditional interpretation"
rather than inventing precision.

============================================================
PERSONALITY
============================================================

Give a personalized personality interpretation.

Include:
- general nature
- emotional tendencies
- thinking style
- social behaviour

============================================================
STRENGTHS
============================================================

Give 4 useful strengths.

============================================================
CHALLENGES
============================================================

Give 4 balanced growth areas.

Do not make these scary.

============================================================
CAREER
============================================================

Give a traditional astrology-inspired career
and education interpretation.

Do not claim that a particular career is guaranteed.

============================================================
LOVE
============================================================

Give a general relationship interpretation.

Do not claim a guaranteed future marriage,
breakup or specific person.

============================================================
CURRENT MONTH
============================================================

Generate a reading for:

${getCurrentMonthAndYear()}

Include:

- Overall
- Career
- Love
- Finance
- Education

Make it practical and encouraging.

============================================================
LUCKY DETAILS
============================================================

Give traditional astrology-inspired:

- Lucky Number
- Lucky Day
- Lucky Colour

These should be presented as traditional guidance,
not scientific facts.

============================================================
JSON FORMAT
============================================================

RETURN ONLY VALID JSON.

Do NOT use markdown.

Use exactly this structure:

{
  "profile": {
    "nakshatra": "",
    "rashi": "",
    "sunSign": "",
    "element": ""
  },

  "nameMeaning": {
    "english": "",
    "malayalam": ""
  },

  "personality": "",

  "strengths": [
    "",
    "",
    "",
    ""
  ],

  "challenges": [
    "",
    "",
    "",
    ""
  ],

  "career": "",

  "love": "",

  "monthly": {
    "monthTitle": "",
    "overview": "",
    "career": "",
    "love": "",
    "finance": "",
    "education": ""
  },

  "lucky": {
    "number": "",
    "day": "",
    "colour": ""
  }
}

Return JSON only.

`;

}


/* ============================================================
   EXTRACT GEMINI TEXT
   ============================================================ */

function extractGeminiText(
    response
) {

    if (
        !response ||
        !response.candidates ||
        !response.candidates.length
    ) {

        return null;

    }


    let output = "";


    response.candidates.forEach(
        function(candidate) {

            if (
                candidate.content &&
                candidate.content.parts
            ) {

                candidate.content.parts.forEach(
                    function(part) {

                        if (part.text) {

                            output +=
                                part.text;

                        }

                    }
                );

            }

        }
    );


    return output.trim();

}


/* ============================================================
   PARSE AI JSON
   ============================================================ */

function parseAIResponse(
    text
) {

    let cleaned =
        text.trim();


    /*
       Remove markdown fences if Gemini
       accidentally adds them.
    */

    cleaned =
        cleaned
            .replace(
                /^```json/i,
                ""
            )
            .replace(
                /^```/,
                ""
            )
            .replace(
                /```$/,
                ""
            )
            .trim();


    /*
       First attempt.
    */

    try {

        return JSON.parse(
            cleaned
        );

    }

    catch (error) {

        /*
           Second attempt:
           extract the JSON object.
        */

        const start =
            cleaned.indexOf(
                "{"
            );

        const end =
            cleaned.lastIndexOf(
                "}"
            );


        if (
            start !== -1 &&
            end !== -1 &&
            end > start
        ) {

            const jsonText =
                cleaned.substring(
                    start,
                    end + 1
                );


            try {

                return JSON.parse(
                    jsonText
                );

            }

            catch (secondError) {

                throw new Error(
                    "Gemini returned invalid JSON."
                );

            }

        }


        throw new Error(
            "Gemini returned invalid JSON."
        );

    }

}


/* ============================================================
   DISPLAY RESULT
   ============================================================ */

function displayResult(
    ai,
    userData
) {

    if (!ai) {

        throw new Error(
            "No result received from Gemini."
        );

    }


    const profile =
        ai.profile || {};

    const meaning =
        ai.nameMeaning || {};

    const monthly =
        ai.monthly || {};

    const lucky =
        ai.lucky || {};


    setText(
        "resultName",
        userData.name
    );


    setText(
        "resultBirth",
        formatBirthDetails(
            userData
        )
    );


    setText(
        "resultNakshatra",
        safeValue(
            profile.nakshatra,
            "Traditional reading"
        )
    );


    setText(
        "resultRashi",
        safeValue(
            profile.rashi,
            "Traditional reading"
        )
    );


    setText(
        "resultSunSign",
        safeValue(
            profile.sunSign,
            "Traditional reading"
        )
    );


    setText(
        "resultElement",
        safeValue(
            profile.element,
            "—"
        )
    );


    setText(
        "englishMeaning",
        safeValue(
            meaning.english,
            "Meaning unavailable."
        )
    );


    setText(
        "malayalamMeaning",
        safeValue(
            meaning.malayalam,
            "പേരിന്റെ അർത്ഥം ലഭ്യമല്ല."
        )
    );


    setText(
        "personality",
        safeValue(
            ai.personality,
            "—"
        )
    );


    renderList(
        "strengths",
        ai.strengths
    );


    renderList(
        "challenges",
        ai.challenges
    );


    setText(
        "career",
        safeValue(
            ai.career,
            "—"
        )
    );


    setText(
        "love",
        safeValue(
            ai.love,
            "—"
        )
    );


    setText(
        "monthTitle",
        safeValue(
            monthly.monthTitle,
            getCurrentMonthAndYear()
        )
    );


    setText(
        "monthlyOverview",
        safeValue(
            monthly.overview,
            "—"
        )
    );


    setText(
        "monthlyCareer",
        safeValue(
            monthly.career,
            "—"
        )
    );


    setText(
        "monthlyLove",
        safeValue(
            monthly.love,
            "—"
        )
    );


    setText(
        "monthlyFinance",
        safeValue(
            monthly.finance,
            "—"
        )
    );


    setText(
        "monthlyEducation",
        safeValue(
            monthly.education,
            "—"
        )
    );


    setText(
        "luckyNumber",
        safeValue(
            lucky.number,
            "—"
        )
    );


    setText(
        "luckyDay",
        safeValue(
            lucky.day,
            "—"
        )
    );


    setText(
        "luckyColour",
        safeValue(
            lucky.colour,
            "—"
        )
    );


    /*
       Show result.
    */

    if (result) {

        result.classList.remove(
            "hidden"
        );

        result.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


/* ============================================================
   SET TEXT
   ============================================================ */

function setText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;

    }

}


/* ============================================================
   SAFE VALUE
   ============================================================ */

function safeValue(
    value,
    fallback
) {

    if (
        value === null ||
        value === undefined
    ) {

        return fallback;

    }


    const text =
        String(value).trim();


    if (!text) {

        return fallback;

    }


    return text;

}


/* ============================================================
   LIST RENDER
   ============================================================ */

function renderList(
    id,
    items
) {

    const element =
        document.getElementById(
            id
        );


    if (!element) {

        return;

    }


    element.innerHTML = "";


    if (
        !Array.isArray(items) ||
        items.length === 0
    ) {

        const li =
            document.createElement(
                "li"
            );

        li.textContent =
            "No information available.";

        element.appendChild(
            li
        );

        return;

    }


    items.forEach(
        function(item) {

            const li =
                document.createElement(
                    "li"
                );

            li.textContent =
                String(item);

            element.appendChild(
                li
            );

        }
    );

}


/* ============================================================
   FORMAT BIRTH DETAILS
   ============================================================ */

function formatBirthDetails(
    data
) {

    const date =
        formatDate(
            data.dateOfBirth
        );


    return (
        date +
        " • " +
        data.birthTime +
        " • " +
        data.birthPlace
    );

}


/* ============================================================
   FORMAT DATE
   ============================================================ */

function formatDate(
    date
) {

    if (!date) {

        return "—";

    }


    const parts =
        date.split("-");


    if (
        parts.length !== 3
    ) {

        return date;

    }


    return (
        parts[2] +
        "-" +
        parts[1] +
        "-" +
        parts[0]
    );

}


/* ============================================================
   CURRENT DATE
   ============================================================ */

function getTodayDate() {

    const now =
        new Date();


    return (
        now.getFullYear() +
        "-" +
        String(
            now.getMonth() + 1
        ).padStart(2, "0") +
        "-" +
        String(
            now.getDate()
        ).padStart(2, "0")
    );

}


/* ============================================================
   CURRENT MONTH + YEAR
   ============================================================ */

function getCurrentMonthAndYear() {

    return new Intl.DateTimeFormat(
        "en-US",
        {
            month: "long",
            year: "numeric"
        }
    ).format(
        new Date()
    );

}


/* ============================================================
   LOADING
   ============================================================ */

function startLoading() {

    if (analyzeBtn) {

        analyzeBtn.disabled =
            true;

    }


    if (buttonText) {

        buttonText.textContent =
            "Reading the stars...";

    }


    if (loading) {

        loading.classList.remove(
            "hidden"
        );

    }


    if (result) {

        result.classList.add(
            "hidden"
        );

    }


    updateLoadingText(
        "Preparing your astro profile..."
    );


    const messages = [

        "Preparing your astro profile...",

        "Reading your birth details...",

        "Exploring traditional astrology...",

        "Understanding your name meaning...",

        "Preparing your personality reading...",

        "Creating this month's prediction...",

        "Almost ready..."

    ];


    let index = 0;


    window.astroLoadingTimer =
        setInterval(
            function() {

                index =
                    (
                        index + 1
                    ) %
                    messages.length;


                updateLoadingText(
                    messages[index]
                );

            },
            1800
        );

}


/* ============================================================
   UPDATE LOADING TEXT
   ============================================================ */

function updateLoadingText(
    text
) {

    if (loadingText) {

        loadingText.textContent =
            text;

    }

}


/* ============================================================
   STOP LOADING
   ============================================================ */

function stopLoading() {

    if (analyzeBtn) {

        analyzeBtn.disabled =
            false;

    }


    if (buttonText) {

        buttonText.textContent =
            "Reveal My Astro Profile";

    }


    if (loading) {

        loading.classList.add(
            "hidden"
        );

    }


    if (
        window.astroLoadingTimer
    ) {

        clearInterval(
            window.astroLoadingTimer
        );

        window.astroLoadingTimer =
            null;

    }

}


/* ============================================================
   ERROR BOX
   ============================================================ */

function showError(
    message
) {

    if (!errorBox) {

        alert(message);

        return;

    }


    errorBox.textContent =
        message;


    errorBox.classList.remove(
        "hidden"
    );


    errorBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ============================================================
   HIDE ERROR
   ============================================================ */

function hideError() {

    if (!errorBox) {

        return;

    }


    errorBox.textContent =
        "";


    errorBox.classList.add(
        "hidden"
    );

}


/* ============================================================
   FRIENDLY ERROR
   ============================================================ */

function getFriendlyError(
    error
) {

    const message =
        error &&
        error.message
            ? error.message
            : "";


    const lower =
        message.toLowerCase();


    if (
        lower.includes(
            "api key"
        )
    ) {

        return (
            "Gemini API key പ്രശ്നമുണ്ട്. " +
            "script.js-ലെ GEMINI_API_KEY പരിശോധിക്കുക."
        );

    }


    if (
        lower.includes(
            "permission"
        ) ||
        lower.includes(
            "403"
        )
    ) {

        return (
            "Gemini API access അനുവദിച്ചിട്ടില്ല. " +
            "API key / API access പരിശോധിക്കുക."
        );

    }


    if (
        lower.includes(
            "429"
        ) ||
        lower.includes(
            "quota"
        ) ||
        lower.includes(
            "rate limit"
        )
    ) {

        return (
            "ഈ Gemini model-ന്റെ limit എത്തിയിരിക്കാം. " +
            "Website automatic ആയി അടുത്ത model try ചെയ്തിട്ടുണ്ട്."
        );

    }


    if (
        lower.includes(
            "failed to fetch"
        )
    ) {

        return (
            "Internet connection അല്ലെങ്കിൽ Gemini connection പ്രശ്നമുണ്ട്."
        );

    }


    if (
        lower.includes(
            "all gemini models failed"
        )
    ) {

        return (
            "Gemini-യുടെ എല്ലാ fallback models-ും പരാജയപ്പെട്ടു. " +
            "API key, internet connection, API access എന്നിവ പരിശോധിക്കുക."
        );

    }


    return (
        message ||
        "Something went wrong. വീണ്ടും ശ്രമിക്കുക."
    );

}


/* ============================================================
   NEW READING
   ============================================================ */

if (newReadingBtn) {

    newReadingBtn.addEventListener(
        "click",
        function() {

            if (result) {

                result.classList.add(
                    "hidden"
                );

            }


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });


            if (nameInput) {

                nameInput.focus();

            }

        }
    );

}


/* ============================================================
   ENTER KEY
   ============================================================ */

if (nameInput) {

    nameInput.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key ===
                "Enter"
            ) {

                event.preventDefault();


                if (astroForm) {

                    astroForm.requestSubmit();

                }

            }

        }
    );

}


/* ============================================================
   DOB MAXIMUM = TODAY
   ============================================================ */

if (dobInput) {

    dobInput.max =
        getTodayDate();

}


/* ============================================================
   END OF SCRIPT
   ============================================================ */