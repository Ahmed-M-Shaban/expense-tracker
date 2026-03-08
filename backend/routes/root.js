const path = require("path");

const express = require("express");

const router = express.Router();

router.get("^/$|/index(.html)?", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "index.html"));
});

module.exports = router;

// 1️⃣ ^/$
// 	•	^ → Start of the string.
// 	•	/ → Matches a literal forward slash (/).
// 	•	$ → End of the string.

// This part matches exactly / (the root URL).

// 2️⃣ /index(.html)?
// 	•	/index → Matches /index literally.
// 	•	(.html)?
// 	•	( and ) → Groups the pattern inside for optional matching.
// 	•	.html → Matches .html literally (the dot . is not a wildcard because it’s inside the group).
// 	•	? → Makes the group optional, meaning it can match both /index and /index.html.

// 3️⃣ | (OR Operator)

// The | operator acts as an “OR”, meaning either ^/$ (root URL) OR /index(.html)? can match.
