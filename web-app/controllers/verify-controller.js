const logger = require("../services/logger");

const title = "Verification Portal";
const root = "verify";

// DEMO MODE: Simple verification using session certificates only.
async function postVerify(req, res, next) {
    try {
        let proofObject;

        try {
            proofObject = JSON.parse(req.body.proofObject);
        } catch (e) {
            throw new Error("Invalid JSON format for proof object");
        }

        const certId = proofObject.certificateId;
        const allCertificates = req.session.certificates || [];
        const cert = allCertificates.find((c) => c.certificateId === certId);

        if (!cert) {
            return res.render("verify-fail", {
                title,
                root,
                logInType: req.session.user_type || "none"
            });
        }

        const proofData = proofObject.disclosedData || {};

        const certData = {
            studentName: cert.studentName,
            studentEmail: proofData.studentEmail || "",
            dateOfIssuing: cert.issueDate,
            universityName: cert.universityName,
            universityEmail: proofData.universityEmail || "",
            _id: cert.certificateId
        };

        return res.render("verify-success", {
            title,
            root,
            logInType: req.session.user_type || "none",
            certData,
            proofData
        });
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

module.exports = { postVerify };
