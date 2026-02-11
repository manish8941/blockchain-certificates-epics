const logger = require("../services/logger");

// DEMO MODE API: No database, blockchain, or external services.
async function getGenerateProof(req, res, next) {
    try {
        let sharedAttributes = req.query.sharedAttributes;

        if (!sharedAttributes || sharedAttributes.length === 0) {
            throw new Error("Choose at least one attribute to share");
        }

        if (!Array.isArray(sharedAttributes)) {
            sharedAttributes = [sharedAttributes];
        }

        const certId = req.query.certId;
        const allCertificates = req.session.certificates || [];
        const cert = allCertificates.find((c) => c.certificateId === certId);

        if (!cert) {
            throw new Error("Certificate not found in current session (DEMO MODE)");
        }

        const disclosedData = {};
        sharedAttributes.forEach((attr) => {
            if (Object.prototype.hasOwnProperty.call(cert, attr)) {
                disclosedData[attr] = cert[attr];
            }
        });

        const proof = {
            mode: "demo",
            certificateId: cert.certificateId,
            issuedBy: cert.universityName
        };

        res.status(200).send({
            proof,
            disclosedData,
            certId: cert.certificateId
        });
    } catch (e) {
        logger.error(e);
        next(e);
    }
}

async function apiErrorHandler(err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // return JSON error in demo mode
    return res
        .status(err.status || 500)
        .send(JSON.stringify(err.message, undefined, 4));
}

module.exports = { getGenerateProof, apiErrorHandler };
