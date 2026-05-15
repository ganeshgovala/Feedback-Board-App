const  VALID_CATEGORIES =[
    "UI/UX",
    "Bug",
    "Feature Request",
    "Performance",
    "Other"
];

const VALID_STATUSES = [
    'Open',
    'Planned',
    'In Progress',
    'Completed'
]

const validateFeedback = (req, res, next) => {
    const {title, description, category, user_id} = req.body;

    console.log(req.body);

    if(!title || !description || !category || !user_id) {
        return res.status(400).json({
            message : "All fields are required"
        })
    }

    if(title.trim() === "" || description.trim() === "") {
        return res.status(400).json({
            message : "Title and Description are mandatory. These fields cannot be empty"
        })
    }


    if(!VALID_CATEGORIES.includes(category.trim())) {
        return res.status(400).json({
            message : "Invalid Category",
            validCategories : VALID_CATEGORIES
        })
    }

    next();
}

const validateStatus = (req, res, next) => {
    const { status } = req.body;

    if(!status) {
        return res.status(400).json({
            message : "Status is required",
        })
    }


    if(status.trim() == "") {
        return res.status(400).json({
            message : "Status cannot be empty"
        })
    }

    if(!VALID_STATUSES.includes(status.trim())) {
        return res.status(400).json({
            message : "Invalid Status",
            validStatuses : VALID_STATUSES
        })
    }

    next();
}

module.exports = {
    validateFeedback,
    validateStatus
}