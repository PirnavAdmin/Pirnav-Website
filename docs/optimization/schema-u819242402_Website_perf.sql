ALTER DATABASE CHARACTER SET utf8mb4;


CREATE TABLE `AdminUsers` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `Username` varchar(100) CHARACTER SET utf8mb4 NOT NULL,
    `PasswordHash` varchar(255) CHARACTER SET utf8mb4 NOT NULL,
    `Role` varchar(50) CHARACTER SET utf8mb4 NOT NULL,
    `CreatedDate` datetime NULL DEFAULT CURRENT_TIMESTAMP,
    `Email` varchar(150) CHARACTER SET utf8mb4 NULL,
    `IsActive` tinyint(1) NOT NULL,
    CONSTRAINT `PK_AdminUsers` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `ChatLogs` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `SessionId` varchar(255) CHARACTER SET utf8mb4 NULL,
    `UserMessage` longtext CHARACTER SET utf8mb4 NULL,
    `BotReply` longtext CHARACTER SET utf8mb4 NULL,
    `Step` longtext CHARACTER SET utf8mb4 NULL,
    `CreatedDate` datetime(6) NOT NULL,
    CONSTRAINT `PK_ChatLogs` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `ContactMessages` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `Name` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Email` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Subject` varchar(200) CHARACTER SET utf8mb4 NOT NULL,
    `Message` longtext CHARACTER SET utf8mb4 NOT NULL,
    `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `Status` longtext CHARACTER SET utf8mb4 NOT NULL,
    CONSTRAINT `PK_ContactMessages` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `InterviewFeedbacks` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `InterviewId` int NOT NULL,
    `CandidateId` int NOT NULL,
    `InterviewerId` int NOT NULL,
    `Rating` int NOT NULL,
    `Comments` longtext CHARACTER SET utf8mb4 NOT NULL,
    `Status` longtext CHARACTER SET utf8mb4 NOT NULL,
    `AdminDecision` longtext CHARACTER SET utf8mb4 NULL,
    `OverallScore` decimal(65,30) NULL,
    `TechnicalRating` decimal(65,30) NULL,
    `ProblemSolvingRating` decimal(65,30) NULL,
    `CommunicationRating` decimal(65,30) NULL,
    `CulturalFitRating` decimal(65,30) NULL,
    `InterviewStage` longtext CHARACTER SET utf8mb4 NULL,
    `KeyStrengths` longtext CHARACTER SET utf8mb4 NULL,
    `AreasForImprovement` longtext CHARACTER SET utf8mb4 NULL,
    `Recommendation` longtext CHARACTER SET utf8mb4 NULL,
    `IsDraft` tinyint(1) NOT NULL,
    `CreatedAt` datetime(6) NOT NULL,
    `IsDeleted` tinyint(1) NOT NULL,
    CONSTRAINT `PK_InterviewFeedbacks` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `Jobs` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `JobTitle` varchar(500) CHARACTER SET utf8mb4 NOT NULL,
    `Department` varchar(150) CHARACTER SET utf8mb4 NULL,
    `WorkLocation` varchar(300) CHARACTER SET utf8mb4 NULL,
    `JobType` varchar(200) CHARACTER SET utf8mb4 NULL,
    `Status` varchar(100) CHARACTER SET utf8mb4 NULL,
    `Experience` varchar(200) CHARACTER SET utf8mb4 NULL,
    `CTC` varchar(200) CHARACTER SET utf8mb4 NULL,
    `HighestQualification` varchar(300) CHARACTER SET utf8mb4 NULL,
    `JobDescription` longtext CHARACTER SET utf8mb4 NULL,
    `KeyResponsibilities` longtext CHARACTER SET utf8mb4 NULL,
    `MandatorySkills` longtext CHARACTER SET utf8mb4 NULL,
    `ApplicationDeadline` datetime NULL,
    `CreatedDate` datetime NULL DEFAULT CURRENT_TIMESTAMP,
    `IsActive` tinyint(1) NULL DEFAULT TRUE,
    CONSTRAINT `PK_Jobs` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `Leads` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `Name` longtext CHARACTER SET utf8mb4 NOT NULL,
    `Email` varchar(255) CHARACTER SET utf8mb4 NOT NULL,
    `Requirement` longtext CHARACTER SET utf8mb4 NOT NULL,
    `CreatedAt` datetime(6) NOT NULL,
    CONSTRAINT `PK_Leads` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `Managers` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `Name` longtext CHARACTER SET utf8mb4 NOT NULL,
    `Email` longtext CHARACTER SET utf8mb4 NOT NULL,
    CONSTRAINT `PK_Managers` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `Services` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `Title` varchar(200) CHARACTER SET utf8mb4 NULL,
    `Icon` varchar(200) CHARACTER SET utf8mb4 NULL,
    `IsActive` tinyint(1) NOT NULL DEFAULT TRUE,
    `CreatedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `PK_Services` PRIMARY KEY (`Id`)
) CHARACTER SET=utf8mb4;


CREATE TABLE `DemoRequests` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `ReferenceNumber` varchar(40) CHARACTER SET utf8mb4 NOT NULL,
    `ProductId` varchar(64) CHARACTER SET utf8mb4 NOT NULL,
    `ProductName` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Name` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Email` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Phone` varchar(30) CHARACTER SET utf8mb4 NOT NULL,
    `Company` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Message` longtext CHARACTER SET utf8mb4 NOT NULL,
    `PreferredDemoDate` datetime(6) NULL,
    `Status` varchar(40) CHARACTER SET utf8mb4 NOT NULL DEFAULT 'New',
    `AssignedToUserId` int NULL,
    `FollowUpDate` datetime(6) NULL,
    `CreatedAt` datetime(6) NOT NULL,
    `UpdatedAt` datetime(6) NOT NULL,
    CONSTRAINT `PK_DemoRequests` PRIMARY KEY (`Id`),
    CONSTRAINT `FK_DemoRequests_AdminUsers_AssignedToUserId` FOREIGN KEY (`AssignedToUserId`) REFERENCES `AdminUsers` (`Id`) ON DELETE SET NULL
) CHARACTER SET=utf8mb4;


CREATE TABLE `JobApplications` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `JobId` int NOT NULL,
    `Name` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Email` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `PhoneNumber` longtext CHARACTER SET utf8mb4 NOT NULL,
    `DateOfBirth` datetime(6) NULL,
    `Gender` longtext CHARACTER SET utf8mb4 NULL,
    `HighestQualification` longtext CHARACTER SET utf8mb4 NULL,
    `TotalExperience` int NULL,
    `CurrentCompany` longtext CHARACTER SET utf8mb4 NULL,
    `CurrentCTC` decimal(65,30) NULL,
    `ExpectedCTC` decimal(65,30) NULL,
    `NoticePeriod` longtext CHARACTER SET utf8mb4 NULL,
    `CurrentLocation` longtext CHARACTER SET utf8mb4 NULL,
    `ResumePath` varchar(300) CHARACTER SET utf8mb4 NULL,
    `Status` longtext CHARACTER SET utf8mb4 NOT NULL,
    `AppliedDate` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `IsDeleted` tinyint(1) NOT NULL,
    CONSTRAINT `PK_JobApplications` PRIMARY KEY (`Id`),
    CONSTRAINT `FK_JobApplications_Jobs_JobId` FOREIGN KEY (`JobId`) REFERENCES `Jobs` (`Id`) ON DELETE CASCADE
) CHARACTER SET=utf8mb4;


CREATE TABLE `DemoActivities` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `DemoRequestId` int NOT NULL,
    `ActivityType` varchar(50) CHARACTER SET utf8mb4 NOT NULL,
    `PreviousStatus` varchar(40) CHARACTER SET utf8mb4 NULL,
    `NewStatus` varchar(40) CHARACTER SET utf8mb4 NULL,
    `Notes` varchar(1000) CHARACTER SET utf8mb4 NOT NULL,
    `EmployeeId` int NULL,
    `EmployeeName` varchar(120) CHARACTER SET utf8mb4 NULL,
    `FollowUpDate` datetime(6) NULL,
    `CreatedAt` datetime(6) NOT NULL,
    CONSTRAINT `PK_DemoActivities` PRIMARY KEY (`Id`),
    CONSTRAINT `FK_DemoActivities_DemoRequests_DemoRequestId` FOREIGN KEY (`DemoRequestId`) REFERENCES `DemoRequests` (`Id`) ON DELETE CASCADE
) CHARACTER SET=utf8mb4;


CREATE TABLE `EmailOutbox` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `EmailType` varchar(50) CHARACTER SET utf8mb4 NOT NULL,
    `RecipientEmail` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `SenderEmail` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `SenderName` varchar(150) CHARACTER SET utf8mb4 NOT NULL,
    `Subject` varchar(250) CHARACTER SET utf8mb4 NOT NULL,
    `HtmlBody` longtext CHARACTER SET utf8mb4 NOT NULL,
    `TextBody` longtext CHARACTER SET utf8mb4 NOT NULL,
    `RelatedDemoRequestId` int NULL,
    `DeliveryStatus` varchar(30) CHARACTER SET utf8mb4 NOT NULL DEFAULT 'Pending',
    `AttemptCount` int NOT NULL,
    `MaxAttempts` int NOT NULL,
    `LastError` varchar(500) CHARACTER SET utf8mb4 NULL,
    `NextRetryAt` datetime(6) NULL,
    `CreatedAt` datetime(6) NOT NULL,
    `SentAt` datetime(6) NULL,
    CONSTRAINT `PK_EmailOutbox` PRIMARY KEY (`Id`),
    CONSTRAINT `FK_EmailOutbox_DemoRequests_RelatedDemoRequestId` FOREIGN KEY (`RelatedDemoRequestId`) REFERENCES `DemoRequests` (`Id`) ON DELETE CASCADE
) CHARACTER SET=utf8mb4;


CREATE TABLE `Interviews` (
    `Id` int NOT NULL AUTO_INCREMENT,
    `ApplicationId` int NOT NULL,
    `InterviewDate` datetime(6) NOT NULL,
    `InterviewTime` time(6) NOT NULL,
    `Mode` longtext CHARACTER SET utf8mb4 NOT NULL,
    `MeetingLink` longtext CHARACTER SET utf8mb4 NOT NULL,
    `Notes` longtext CHARACTER SET utf8mb4 NOT NULL,
    `Status` longtext CHARACTER SET utf8mb4 NOT NULL,
    `ManagerId` int NOT NULL,
    `CreatedAt` datetime(6) NOT NULL,
    `FeedbackToken` longtext CHARACTER SET utf8mb4 NULL,
    `ReminderSent` tinyint(1) NOT NULL,
    `IsDeleted` tinyint(1) NOT NULL,
    CONSTRAINT `PK_Interviews` PRIMARY KEY (`Id`),
    CONSTRAINT `FK_Interviews_JobApplications_ApplicationId` FOREIGN KEY (`ApplicationId`) REFERENCES `JobApplications` (`Id`) ON DELETE CASCADE,
    CONSTRAINT `FK_Interviews_Managers_ManagerId` FOREIGN KEY (`ManagerId`) REFERENCES `Managers` (`Id`) ON DELETE CASCADE
) CHARACTER SET=utf8mb4;


INSERT INTO `Managers` (`Id`, `Email`, `Name`)
VALUES (1, 'shyam@pirnav.com', 'Shyam'),
(2, 'kiana@pirnav.com', 'Kiana');


CREATE INDEX `IX_ChatLogs_CreatedDate` ON `ChatLogs` (`CreatedDate`);


CREATE INDEX `IX_ChatLogs_SessionId` ON `ChatLogs` (`SessionId`);


CREATE INDEX `IX_ContactMessages_Email` ON `ContactMessages` (`Email`);


CREATE INDEX `IX_DemoActivities_DemoRequestId` ON `DemoActivities` (`DemoRequestId`);


CREATE INDEX `IX_DemoRequests_AssignedToUserId` ON `DemoRequests` (`AssignedToUserId`);


CREATE INDEX `IX_DemoRequests_CreatedAt` ON `DemoRequests` (`CreatedAt`);


CREATE INDEX `IX_DemoRequests_Email` ON `DemoRequests` (`Email`);


CREATE INDEX `IX_DemoRequests_ProductId` ON `DemoRequests` (`ProductId`);


CREATE UNIQUE INDEX `IX_DemoRequests_ReferenceNumber` ON `DemoRequests` (`ReferenceNumber`);


CREATE INDEX `IX_DemoRequests_Status` ON `DemoRequests` (`Status`);


CREATE INDEX `IX_EmailOutbox_DeliveryStatus_NextRetryAt` ON `EmailOutbox` (`DeliveryStatus`, `NextRetryAt`);


CREATE INDEX `IX_EmailOutbox_RelatedDemoRequestId` ON `EmailOutbox` (`RelatedDemoRequestId`);


CREATE INDEX `IX_Interviews_ApplicationId` ON `Interviews` (`ApplicationId`);


CREATE INDEX `IX_Interviews_ManagerId` ON `Interviews` (`ManagerId`);


CREATE INDEX `IX_JobApplications_AppliedDate` ON `JobApplications` (`AppliedDate`);


CREATE UNIQUE INDEX `IX_JobApplications_JobId_Email` ON `JobApplications` (`JobId`, `Email`);


CREATE INDEX `IX_Jobs_IsActive` ON `Jobs` (`IsActive`);


CREATE INDEX `IX_Leads_Email` ON `Leads` (`Email`);


