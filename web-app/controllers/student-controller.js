// REDESIGNED DEMO MODE STUDENT CONTROLLER

const logger = require("../services/logger");

const title = "Student";
const root = "student";

// ================= REGISTER =================
async function postRegisterStudent(req, res, next) {
    try {
        const registrationNumber = req.body.registrationNumber;
        const name = req.body.name;

        req.session.user_type = "student";
        req.session.studentRegNo = registrationNumber;
        req.session.name = name;

        logger.info("Student registered (DEMO MODE)");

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
async function postLoginStudent(req, res, next) {
    try {
        const registrationNumber = req.body.registrationNumber;

        req.session.user_type = "student";
        req.session.studentRegNo = registrationNumber;

        logger.info("Student logged in using Registration Number");

        return res.redirect("/student/dashboard");
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

// ================= DASHBOARD =================
async function getDashboard(req, res, next) {
    try {
        const allCertificates = req.session.certificates || [];

        const certData = allCertificates.filter(
            (cert) => cert.studentRegNo === req.session.studentRegNo
        );

        return res.render("dashboard-student", {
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

// ================= LOGOUT =================
async function logOutAndRedirect(req, res, next) {
    req.session.destroy(function () {
        res.redirect("/");
    });
}

module.exports = {
    postRegisterStudent,
    postLoginStudent,
    getDashboard,
    logOutAndRedirect
};

