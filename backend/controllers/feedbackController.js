const feedbackModel = require("../models/feedbackModel");

const getFeedback = (req, res) => {
    try {
        const data = feedbackModel.getAllFeedback();
        res.status(200).json(data);
    } catch(e) {
        res.status(500).json({
            message : "Unable to fetch feedback data",
            error : e.message
        });
    }
}

const postFeedback = (req, res) => {
    try {
        const data = req.body;
        const {title, description, category, user_id} = data;

        console.log("post feedback working");
        
        const feedback = feedbackModel.addFeedback(title, description, category, user_id);

        res.status(200).json({
            message : "Feedback added successfully",
            data : feedback
        })
    } catch(e) {
        res.status(500).json({
            message : "Unable to Add Feedback.",
            error : e.message
        });
    }
}

const upVoteFeedback = (req, res) => {
    try {
        const id = req.params.id;
        const response = feedbackModel.upVoteFeedback(id);

        if(response.changes == 0) {
            res.status(400).json({
                message : "No data updated",
                data : response
            })
        }

        res.status(200).json({
            message : "Upvote successfull",
            data : response
        });
    } catch(e) {
        res.status(500).json({
            message : "Unable to UpVote. Please try again later",
            error : e.message
        });
    }
}

const deVoteFeedback = (req, res) => {
    try {
        const id = req.params.id;
        const response = feedbackModel.deVoteFeedback(id);

        if(response.changes == 0) {
            res.status(400).json({
                message : "No data updated",
                data : response
            })
        }

        res.status(200).json({
            message : "deVote successfull",
            data : response
        });
    } catch(e) {
        res.status(500).json({
            message : "Unable to DeVote. Please try again later",
            error : e.message
        });
    }
}

const deleteFeedback = (req, res) => {
    try {
        const id = req.params.id;

        const response = feedbackModel.deleteFeedback(id);

        res.status(200).json({
            message : "Feedback removed successfully",
            response : response
        }); 
    } catch(e) {
        res.send(500).json({
            message : "Unable to delete the feedback",
            error : e.message
        });
    }
}

const updateStatus = (req, res) => {
    try {
        const id = req.params.id;
        const {status} = req.body;

        const response = feedbackModel.updateStatus(id, status);

        res.status(200).json({
            message : "Status successfully Updated",
            response : response
        })
    } catch(e) {
        res.status(500).json({
            message : "Unable to update the status",
            error : e.message
        })
    }
}

module.exports = {
    getFeedback,
    postFeedback,
    upVoteFeedback,
    deleteFeedback,
    updateStatus,
    deVoteFeedback
};