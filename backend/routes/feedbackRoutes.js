const express = require("express");
const { getFeedback, postFeedback, upVoteFeedback, deleteFeedback, updateStatus, deVoteFeedback } = require("../controllers/feedbackController");
const { validateFeedback, validateStatus } = require("../middlewares/validateFeedback");
const router = express.Router();

router.get("/", getFeedback);
router.post("/postFeedback", validateFeedback, postFeedback);
router.patch("/:id/upvote", upVoteFeedback)
router.delete("/:id/delete", deleteFeedback)
router.patch("/:id/updateStatus", validateStatus, updateStatus)
router.patch("/:id/devote", deVoteFeedback)

module.exports = router;