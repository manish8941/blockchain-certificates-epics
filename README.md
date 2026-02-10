# Blockchain-based Academic Certificate Verification (EPICS Demo)

## Overview
This project demonstrates a blockchain-based system for issuing and verifying academic certificates using Hyperledger Fabric.

The system helps prevent fake certificates and enables instant verification without relying on a central authority.

---

## My Contribution
I was responsible for the following components of the project:

- Hyperledger Fabric network setup (peers, orderer, channel creation)
- Smart contract (chaincode) design and lifecycle understanding
- Backend and frontend integration
- Demo-mode configuration for Windows environment
- System architecture and workflow design

---

## Tech Stack
- Hyperledger Fabric
- Node.js
- Express.js
- Docker
- MongoDB (production) / In-memory store (demo)
- Git & GitHub

---

## Demo Mode Explanation
Due to Docker and Hyperledger Fabric chaincode build limitations on Windows, the project is demonstrated in **demo mode**, where blockchain and database services are decoupled from the UI.

In Linux or cloud environments, full blockchain interaction works as intended.

---

## Project Architecture
1. Universities issue academic certificates
2. Certificate hash is stored on the blockchain
3. Students manage certificates via the web application
4. Employers verify certificates without contacting the issuing university

---

## Future Enhancements
- UI/UX improvements (handled by frontend team member)
- Full smart contract invocation
- Cloud deployment and scalability

---

## Author
Manish Yadav  
EPICS Project
