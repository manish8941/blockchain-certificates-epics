// REDESIGNED DEMO MODE UNIVERSITY CONTROLLER

const crypto = require("crypto");
const logger = require("../services/logger");

const title = "University";
const root = "university";

// ================= REGISTER =================
async function postRegisterUniversity(req, res, next) {
    try {
        req.session.user_type = "university";
        req.session.email = req.body.email;
        req.session.name = req.body.name;

        if (!req.session.certificates) {
            req.session.certificates = [];
        }

        logger.info("University registered (DEMO MODE)");

        return res.render("register-success", {
            title,
            root,
            logInType: req.session.user_type
        });
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

// ================= LOGIN =================
async function postLoginUniversity(req, res, next) {
    try {
        req.session.user_type = "university";
        req.session.email = req.body.email;
        req.session.name = "Demo University";

        if (!req.session.certificates) {
            req.session.certificates = [];
        }

        logger.info("University logged in (DEMO MODE)");

        return res.redirect("/university/issue");
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

// ================= ISSUE CERTIFICATE =================
async function postIssueCertificate(req, res, next) {
    try {
        if (!req.session.certificates) {
            req.session.certificates = [];
        }

        const certificateData = {
            studentRegNo: req.body.studentRegNo,
            studentName: req.body.studentName,
            degree: req.body.degree,
            cgpa: req.body.cgpa,
            issueDate: req.body.issueDate,
            universityName: req.session.name
        };

        // Generate certificateId (random unique ID)
        const certificateId = crypto.randomBytes(8).toString("hex");

        // Generate SHA-256 hash of certificate data
        const hash = crypto
            .createHash("sha256")
            .update(JSON.stringify(certificateData))
            .digest("hex");

        const finalCertificate = {
            certificateId,
            ...certificateData,
            hash,
            immutable: true
        };

        req.session.certificates.push(finalCertificate);

        logger.info("Certificate issued in DEMO MODE (session only)");

        return res.render("issue-success", {
            title,
            root,
            logInType: req.session.user_type
        });
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

// ================= DASHBOARD =================
async function getDashboard(req, res, next) {
    try {
        const certData = req.session.certificates || [];

        return res.render("dashboard-university", {
            title,
            root,
            certData,
            logInType: req.session.user_type
        });
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

async function logOutAndRedirect(req, res, next) {
    req.session.destroy(function () {
        res.redirect("/");
    });
}

module.exports = {
    postRegisterUniversity,
    postLoginUniversity,
    postIssueCertificate,
    getDashboard,
    logOutAndRedirect
};

