import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const FULL_NAME = "john_doe";
const DOB = "17091999";
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

const isIntegerString = (s) => /^-?\d+$/.test(s);
const isAlphaString = (s) => /^[A-Za-z]+$/.test(s);

function alternateCapsReverseFromChars(chars) {
  const arr = Array.isArray(chars) ? [...chars] : String(chars).split("");
  const rev = arr.reverse();
  return rev
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
}

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "'data' must be an array",
      });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    const lettersConcat = [];

    for (const raw of data) {
      const item = String(raw);
      if (isIntegerString(item)) {
        const n = parseInt(item, 10);
        sum += n;
        if (Math.abs(n) % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);
      } else if (isAlphaString(item)) {
        alphabets.push(item.toUpperCase());
        for (const ch of item) lettersConcat.push(ch);
      } else {
        special_characters.push(item);
      }
    }

    const concat_string = alternateCapsReverseFromChars(lettersConcat);

    const result = {
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string,
    };

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: err.message,
    });
  }
});

app.get("/", (req, res) => res.send("BFHL API: POST /bfhl"));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
