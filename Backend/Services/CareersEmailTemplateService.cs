using System.Net;
using System.Text;
using Pirnav.API.Helpers;
using Pirnav.API.Models;

namespace Pirnav.API.Services
{
    public record CareersRenderedEmail(string Subject, string HtmlBody, string TextBody);

    public static class CareersEmailTemplateService
    {
        public static string BuildApplicationReference(JobApplication application)
        {
            var year = application.AppliedDate == default
                ? DateTime.UtcNow.Year
                : application.AppliedDate.Year;
            return $"PIR-APP-{year}-{application.Id:D5}";
        }

        public static CareersRenderedEmail BuildHrNotificationEmail(
            JobApplication application,
            string jobTitle,
            string referenceNumber,
            string resumeFileName,
            long resumeBytes,
            string baseUrl)
        {
            var normalizedBase = baseUrl.TrimEnd('/');
            var reviewUrl = $"{normalizedBase}/admin/applications";
            var publicSiteUrl = EmailTemplateHelper.ResolvePublicSiteUrl(normalizedBase);

            var safeName = WebUtility.HtmlEncode(application.Name);
            var safeJobTitle = WebUtility.HtmlEncode(jobTitle);
            var safeRef = WebUtility.HtmlEncode(referenceNumber);
            var safeEmail = WebUtility.HtmlEncode(application.Email);
            var safePhone = WebUtility.HtmlEncode(application.PhoneNumber);
            var safeLocation = WebUtility.HtmlEncode(
                string.IsNullOrWhiteSpace(application.CurrentLocation) ? "Not specified" : application.CurrentLocation);
            var experienceDisplay = FormatExperience(application.TotalExperience);
            var appliedDisplay = FormatAppliedOnIst(application.AppliedDate);
            var resumeSizeDisplay = FormatFileSize(resumeBytes);
            var safeResumeName = WebUtility.HtmlEncode(
                string.IsNullOrWhiteSpace(resumeFileName) ? "Candidate_Resume.pdf" : Path.GetFileName(resumeFileName));

            var detailRows = new (string Cid, string Label, string ValueHtml)[]
            {
                ("pirnav-icon-user", "Candidate Name", $"<strong style='color:#0f172a;'>{safeName}</strong>"),
                ("pirnav-icon-briefcase", "Position Applied", safeJobTitle),
                ("pirnav-icon-ref", "Application Reference",
                    $"<span style='display:inline-block;background-color:#fde8d7;color:#0f172a;font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;font-family:Consolas,Menlo,monospace;'>{safeRef}</span>"),
                ("pirnav-icon-calendar", "Experience", WebUtility.HtmlEncode(experienceDisplay)),
                ("pirnav-icon-email", "Email",
                    $"<a href='mailto:{safeEmail}' style='color:#0b7286;text-decoration:underline;word-break:break-all;'>{safeEmail}</a>"),
                ("pirnav-icon-phone", "Phone", safePhone),
                ("pirnav-icon-location", "Location", safeLocation),
                ("pirnav-icon-calendar", "Applied On", WebUtility.HtmlEncode(appliedDisplay)),
            };

            var rowsHtml = BuildDetailTableRows(detailRows);
            var safeReviewUrl = WebUtility.HtmlEncode(reviewUrl);

            var innerRows = $@"
          <!-- Brand Top Strip -->
          <tr>
            <td style='background-color:#061829;padding:14px 24px;border-bottom:1px solid #163b52;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' class='mob-stack-td'>
                    <img src='cid:pirnav-logo-white' width='136' alt='PIRNAV Software Solutions' class='mob-logo' style='display:block;width:136px;max-width:100%;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-stack-td mob-header-links' style='font-size:12.5px;font-weight:600;color:#cbd5e1;'>
                    Recruitment Alert
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Dark Hero Banner -->
          <tr>
            <td style='background-color:#061829;background-image:linear-gradient(125deg,#061829 0%,#083448 62%,#0d6272 100%);padding:22px 24px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td valign='middle' class='mob-stack-td' style='padding-right:14px;'>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='width:38px;height:3px;background-color:#f97316;border-radius:2px;font-size:0;line-height:0;'>&nbsp;</td>
                      </tr>
                    </table>
                    <h1 class='mob-hero-title' style='margin:10px 0 8px 0;font-size:25px;line-height:1.18;font-weight:800;color:#ffffff;letter-spacing:-0.02em;'>
                      New Job<br />Application Received
                    </h1>
                    <p style='margin:0;font-size:13px;line-height:1.45;color:#94e2ea;font-weight:600;font-family:Consolas,Menlo,monospace;'>
                      {safeRef}
                    </p>
                  </td>
                  <td align='right' valign='middle' width='240' class='mob-stack-td mob-center' style='width:240px;'>
                    <img src='cid:pirnav-careers-admin-hero' width='230' alt='PIRNAV Careers Portal' class='mob-hero-img' style='display:block;width:230px;max-width:100%;height:auto;border:0;margin-left:auto;' />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class='mob-pad' style='padding:24px 28px 26px 28px;background-color:#ffffff;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td style='font-size:17px;font-weight:700;color:#0f172a;padding:0 0 6px 0;'>
                    Hello HR Team,
                  </td>
                </tr>
                <tr>
                  <td style='font-size:14px;line-height:1.65;color:#334155;padding:0 0 18px 0;'>
                    A new job application has been submitted through the <strong style='color:#0f172a;'>PIRNAV</strong> careers portal. Please find the candidate details below and take the necessary action.
                  </td>
                </tr>

                <!-- Application Details Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f8fbfd;border:1px solid #dce7ef;border-radius:12px;padding:16px 18px 8px 18px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='padding:0 0 12px 0;border-bottom:1px solid #e4edf3;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:9px;'>
                                <img src='cid:pirnav-icon-user' width='24' height='24' alt='' style='display:block;width:24px;height:24px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:15px;font-weight:700;color:#0f172a;'>
                                Application Details
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:12px 0 0 0;'>
                          {rowsHtml}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr><td height='14' style='height:14px;font-size:0;line-height:0;'>&nbsp;</td></tr>

                <!-- Resume (CV) Attachment Summary Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#ffffff;border:1px solid #dce7ef;border-radius:12px;padding:14px 16px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td valign='middle' width='42' style='width:42px;padding-right:10px;'>
                          <img src='cid:pirnav-icon-resume' width='34' height='34' alt='CV' style='display:block;width:34px;height:34px;border:0;' />
                        </td>
                        <td valign='middle'>
                          <div style='font-size:13.5px;font-weight:700;color:#0f172a;line-height:1.3;'>Resume (CV)</div>
                          <div style='font-size:12.5px;color:#475569;line-height:1.4;word-break:break-word;'>{safeResumeName} ({WebUtility.HtmlEncode(resumeSizeDisplay)})</div>
                        </td>
                        <td align='right' valign='middle' width='36' style='width:36px;'>
                          <img src='cid:pirnav-icon-download' width='24' height='24' alt='Attached' style='display:block;width:24px;height:24px;border:0;margin-left:auto;' />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Review Application CTA -> /admin/applications -->
                <tr>
                  <td align='center' style='padding:22px 0 4px 0;'>
                    <a class='mob-cta' href='{safeReviewUrl}' target='_blank' rel='noopener noreferrer' style='display:inline-block;background-color:#0b7286;background-image:linear-gradient(90deg,#0b7286,#0f8a9c);color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;padding:13px 32px;border-radius:999px;text-align:center;'>
                      Review Application &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          {EmailTemplateHelper.BuildDarkBrandFooterRow(publicSiteUrl)}";

            var subject = $"New Job Application Received \u2013 {jobTitle} \u2013 {referenceNumber}";
            var preheader = $"{safeName} applied for {safeJobTitle} ({safeRef}). Resume attached.";
            var htmlBody = EmailTemplateHelper.WrapResponsiveEmailDocument(
                $"New Job Application - {referenceNumber}",
                preheader,
                innerRows);

            var textBody = $"New Job Application Received\n\n" +
                           $"Reference: {referenceNumber}\n" +
                           $"Candidate Name: {application.Name}\n" +
                           $"Position Applied: {jobTitle}\n" +
                           $"Experience: {experienceDisplay}\n" +
                           $"Email: {application.Email}\n" +
                           $"Phone: {application.PhoneNumber}\n" +
                           $"Location: {(string.IsNullOrWhiteSpace(application.CurrentLocation) ? "Not specified" : application.CurrentLocation)}\n" +
                           $"Applied On: {appliedDisplay}\n" +
                           $"Resume (CV): {resumeFileName} ({resumeSizeDisplay}) - Attached to this email\n\n" +
                           $"Review Application: {reviewUrl}";

            return new CareersRenderedEmail(subject, htmlBody, textBody);
        }


        public static CareersRenderedEmail BuildCandidateConfirmationEmail(
            JobApplication application,
            string jobTitle,
            string referenceNumber,
            string baseUrl)
        {
            var normalizedBase = baseUrl.TrimEnd('/');
            var publicSiteUrl = EmailTemplateHelper.ResolvePublicSiteUrl(normalizedBase);
            var careersUrl = $"{publicSiteUrl}/careers";

            var safeName = WebUtility.HtmlEncode(application.Name);
            var safeJobTitle = WebUtility.HtmlEncode(jobTitle);
            var safeRef = WebUtility.HtmlEncode(referenceNumber);
            var appliedDisplay = FormatAppliedOnIst(application.AppliedDate);

            var detailRows = new (string Cid, string Label, string ValueHtml)[]
            {
                ("pirnav-icon-user", "Position Applied", $"<strong style='color:#0f172a;'>{safeJobTitle}</strong>"),
                ("pirnav-icon-ref", "Application Reference",
                    $"<span style='display:inline-block;background-color:#fde8d7;color:#0f172a;font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;font-family:Consolas,Menlo,monospace;'>{safeRef}</span>"),
                ("pirnav-icon-calendar", "Applied On", WebUtility.HtmlEncode(appliedDisplay)),
            };

            var rowsHtml = BuildDetailTableRows(detailRows);
            var safeCareersUrl = WebUtility.HtmlEncode(careersUrl);

            var innerRows = $@"
          <!-- Dark Navy Top Bar -->
          <tr>
            <td style='background-color:#061829;padding:16px 24px 10px 24px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' class='mob-stack-td'>
                    <img src='cid:pirnav-logo-white' width='136' alt='PIRNAV Software Solutions' class='mob-logo' style='display:block;width:136px;max-width:100%;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-stack-td mob-header-links' style='font-size:12px;line-height:1.35;color:#cbd5e1;'>
                    <strong style='color:#ffffff;font-size:12.5px;'>Careers at PIRNAV</strong><br class='mob-hide' />
                    <span class='mob-hide'>Build Your Future</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Teal Wave Banner with Envelope Checkmark -->
          <tr>
            <td style='background-color:#ffffff;padding:0;line-height:0;font-size:0;'>
              <img src='cid:pirnav-careers-wave' width='640' alt='Application Received' style='display:block;width:100%;max-width:640px;height:auto;border:0;' />
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class='mob-pad' style='padding:6px 28px 24px 28px;background-color:#ffffff;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='center' style='padding:0 0 6px 0;'>
                    <h1 class='mob-hero-title' style='margin:0;font-size:26px;line-height:1.25;font-weight:800;color:#0b1c2c;letter-spacing:-0.02em;'>Application Received!</h1>
                  </td>
                </tr>
                <tr>
                  <td align='center' style='padding:0 0 18px 0;'>
                    <img src='cid:pirnav-orange-curve' width='146' alt='' style='display:block;width:146px;height:auto;border:0;margin:0 auto;' />
                  </td>
                </tr>
                <tr>
                  <td style='font-size:16px;font-weight:700;color:#0f172a;padding:0 0 6px 0;'>
                    Hi {safeName},
                  </td>
                </tr>
                <tr>
                  <td style='font-size:14px;line-height:1.65;color:#334155;padding:0 0 18px 0;'>
                    Thank you for applying for the <strong style='color:#0f172a;'>{safeJobTitle}</strong> position at PIRNAV. We&#39;ve successfully received your application and our recruitment team will review it shortly.
                  </td>
                </tr>

                <!-- Your Application Details Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f8fbfd;border:1px solid #d5e2ea;border-radius:12px;padding:16px 18px 8px 18px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='padding:0 0 12px 0;border-bottom:1px solid #e4edf3;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:9px;'>
                                <img src='cid:pirnav-icon-briefcase' width='24' height='24' alt='' style='display:block;width:24px;height:24px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:15px;font-weight:700;color:#0f172a;'>
                                Your Application Details
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:12px 0 0 0;'>
                          {rowsHtml}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr><td height='16' style='height:16px;font-size:0;line-height:0;'>&nbsp;</td></tr>

                <!-- What Happens Next? 3-Stage Stepper -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f8fbfd;border:1px solid #d5e2ea;border-radius:12px;padding:16px 18px 18px 18px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='padding:0 0 14px 0;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:9px;'>
                                <img src='cid:pirnav-icon-calendar' width='22' height='22' alt='' style='display:block;width:22px;height:22px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:14.5px;font-weight:700;color:#0f172a;'>
                                What Happens Next?
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td width='33%' align='center' valign='top' class='mob-step-td' style='padding:0 6px;'>
                                <img src='cid:pirnav-step-check' width='36' height='36' alt='' style='display:block;width:36px;height:36px;border:0;margin:0 auto 7px auto;' />
                                <div class='mob-step-text' style='font-size:12px;font-weight:700;color:#15803d;line-height:1.3;'>Application<br />Received</div>
                              </td>
                              <td width='34%' align='center' valign='top' class='mob-step-td' style='padding:0 6px;'>
                                <img src='cid:pirnav-step-review' width='36' height='36' alt='' style='display:block;width:36px;height:36px;border:0;margin:0 auto 7px auto;' />
                                <div class='mob-step-text' style='font-size:12px;font-weight:700;color:#0b7286;line-height:1.3;'>Under<br />Review</div>
                              </td>
                              <td width='33%' align='center' valign='top' class='mob-step-td' style='padding:0 6px;'>
                                <img src='cid:pirnav-step-interview' width='36' height='36' alt='' style='display:block;width:36px;height:36px;border:0;margin:0 auto 7px auto;' />
                                <div class='mob-step-text' style='font-size:12px;font-weight:600;color:#475569;line-height:1.3;'>Interview<br />(If Shortlisted)</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- CTA Button -->
                <tr>
                  <td align='center' style='padding:20px 0 16px 0;'>
                    <a class='mob-cta' href='{safeCareersUrl}' target='_blank' rel='noopener noreferrer' style='display:inline-block;background-color:#0b7286;background-image:linear-gradient(90deg,#0b7286,#0f8a9c);color:#ffffff;font-size:14.5px;font-weight:700;line-height:1.2;text-decoration:none;padding:12px 28px;border-radius:999px;text-align:center;'>
                      Explore More Opportunities &rarr;
                    </a>
                  </td>
                </tr>

                <!-- Info Strip -->
                <tr>
                  <td style='background-color:#edf6f8;border:1px solid #d5e8ed;border-radius:10px;padding:11px 14px;'>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td valign='middle' style='padding-right:9px;'>
                          <img src='cid:pirnav-icon-info' width='22' height='22' alt='' style='display:block;width:22px;height:22px;border:0;' />
                        </td>
                        <td valign='middle' style='font-size:12.5px;color:#334155;line-height:1.4;'>
                          You will receive an update on the next steps via email.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          {EmailTemplateHelper.BuildDarkBrandFooterRow(publicSiteUrl)}";

            var subject = $"PIRNAV \u2013 Application Received for {jobTitle} ({referenceNumber})";
            var preheader = $"Thank you for applying for {safeJobTitle} at PIRNAV. Reference: {safeRef}.";
            var htmlBody = EmailTemplateHelper.WrapResponsiveEmailDocument(
                $"Application Received - {referenceNumber}",
                preheader,
                innerRows);

            var textBody = $"Hi {application.Name},\n\n" +
                           $"Thank you for applying for the {jobTitle} position at PIRNAV. We have successfully received your application and our recruitment team will review it shortly.\n\n" +
                           $"Position Applied: {jobTitle}\n" +
                           $"Application Reference: {referenceNumber}\n" +
                           $"Applied On: {appliedDisplay}\n\n" +
                           $"What Happens Next:\n" +
                           $"1. Application Received\n" +
                           $"2. Under Review\n" +
                           $"3. Interview (If Shortlisted)\n\n" +
                           $"Explore more opportunities: {careersUrl}\n\n" +
                           $"Warm regards,\nPIRNAV Software Solutions Pvt. Ltd.";

            return new CareersRenderedEmail(subject, htmlBody, textBody);
        }

        public static CareersRenderedEmail BuildCandidateShortlistedEmail(
            JobApplication application,
            string jobTitle,
            string referenceNumber,
            string baseUrl)
        {
            var normalizedBase = baseUrl.TrimEnd('/');
            var publicSiteUrl = EmailTemplateHelper.ResolvePublicSiteUrl(normalizedBase);
            var applicationDetailsUrl = application.JobId > 0
                ? $"{publicSiteUrl}/careers/{application.JobId}"
                : $"{publicSiteUrl}/careers";

            var displayName = FormatCandidateName(application.Name);
            var safeName = WebUtility.HtmlEncode(displayName);
            var safeJobTitle = WebUtility.HtmlEncode(jobTitle);
            var safeRef = WebUtility.HtmlEncode(referenceNumber);
            var safeActionUrl = WebUtility.HtmlEncode(applicationDetailsUrl);
            var safeSiteUrl = WebUtility.HtmlEncode(publicSiteUrl);

            var innerRows = $@"
          <!-- Header & Wave Hero -->
          <tr>
            <td style='background-color:#e9f6fd;background-image:linear-gradient(155deg,#ffffff 0%,#eaf6fd 58%,#d6eefb 100%);padding:18px 26px 8px 26px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' style='padding-bottom:14px;'>
                    <img src='cid:pirnav-logo-dark' width='148' alt='PIRNAV Software Solutions Pvt. Ltd.' class='mob-logo' style='display:block;width:148px;max-width:100%;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-hide' style='padding-bottom:14px;font-size:12px;font-weight:600;color:#0b4c7a;'>
                    Careers at PIRNAV
                  </td>
                </tr>
              </table>

              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td valign='middle' class='mob-stack-td' style='padding-right:14px;'>
                    <h1 class='mob-hero-title' style='margin:0 0 6px 0;font-size:30px;line-height:1.15;font-weight:800;color:#0b2545;letter-spacing:-0.02em;'>
                      Congratulations!
                    </h1>
                    <p style='margin:0 0 12px 0;font-size:17px;line-height:1.35;font-weight:500;color:#1e3a5f;'>
                      You&#39;ve been shortlisted!
                    </p>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='width:54px;height:4px;background-color:#0d9488;border-radius:99px;font-size:0;line-height:0;'>&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                  <td align='right' valign='middle' width='175' class='mob-stack-td mob-center' style='width:175px;'>
                    <img src='cid:pirnav-shortlist-envelope' width='168' alt='Application Shortlisted' class='mob-hero-img' style='display:block;width:168px;max-width:100%;height:auto;border:0;margin-left:auto;' />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Soft Curved Wave Transition -->
          <tr>
            <td style='background-color:#ffffff;padding:0;line-height:0;font-size:0;'>
              <img src='cid:pirnav-soft-wave-divider' alt='' class='mob-full-img' style='display:block;width:100%;max-width:640px;height:auto;border:0;' />
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td class='mob-pad' style='padding:10px 28px 26px 28px;background-color:#ffffff;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td style='font-size:16px;font-weight:700;color:#0f172a;padding:0 0 10px 0;'>
                    Dear {safeName},
                  </td>
                </tr>
                <tr>
                  <td style='font-size:14.5px;line-height:1.65;color:#334155;padding:0 0 18px 0;'>
                    We are pleased to share that your application for the <strong style='color:#0f172a;'>{safeJobTitle}</strong> role (<span style='font-family:Consolas,Menlo,monospace;font-size:13px;color:#0b4c7a;font-weight:700;'>{safeRef}</span>) has been shortlisted for the next stage of the hiring process at <strong style='color:#0f172a;'>PIRNAV Software Solutions Pvt. Ltd.</strong> Your skills and experience stood out to our recruitment team.
                  </td>
                </tr>

                <!-- APPLICATION STATUS Highlight Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#e9f6fc;background-image:linear-gradient(95deg,#e4f4fc 0%,#f4fbfe 100%);border:1px solid #cce6f4;border-radius:14px;padding:16px 20px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td valign='middle' width='68' style='width:68px;padding-right:16px;'>
                          <img src='cid:pirnav-shortlist-badge' width='56' height='56' alt='Shortlisted' style='display:block;width:56px;height:56px;border:0;' />
                        </td>
                        <td valign='middle' style='border-left:1px solid #cce0ec;padding-left:16px;'>
                          <div style='font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#475569;margin-bottom:3px;'>
                            APPLICATION STATUS
                          </div>
                          <div style='font-size:23px;font-weight:800;line-height:1.15;color:#0b7286;margin-bottom:4px;'>
                            Shortlisted
                          </div>
                          <div style='font-size:13px;line-height:1.4;color:#334155;'>
                            You have successfully progressed to the next stage.
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr><td height='16' style='height:16px;font-size:0;line-height:0;'>&nbsp;</td></tr>

                <!-- What Happens Next? Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f8fbfd;border:1px solid #dce9f2;border-radius:14px;padding:18px 20px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='font-size:16px;font-weight:800;color:#0f2544;padding:0 0 14px 0;'>
                          What Happens Next?
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:0 0 12px 0;'>
                          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='top' width='40' style='width:40px;padding-right:12px;'>
                                <img src='cid:pirnav-icon-calendar' width='30' height='30' alt='' style='display:block;width:30px;height:30px;border:0;' />
                              </td>
                              <td valign='top'>
                                <div style='font-size:14px;font-weight:700;color:#0f172a;margin-bottom:2px;'>Interview Scheduling</div>
                                <div style='font-size:13px;line-height:1.45;color:#475569;'>Our recruitment team will contact you shortly with your interview schedule and meeting details.</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:0 0 12px 0;'>
                          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='top' width='40' style='width:40px;padding-right:12px;'>
                                <img src='cid:pirnav-icon-user' width='30' height='30' alt='' style='display:block;width:30px;height:30px;border:0;' />
                              </td>
                              <td valign='top'>
                                <div style='font-size:14px;font-weight:700;color:#0f172a;margin-bottom:2px;'>Interview Discussion</div>
                                <div style='font-size:13px;line-height:1.45;color:#475569;'>A focused conversation to explore your technical expertise, experience, and fit for the role.</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:0;'>
                          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='top' width='40' style='width:40px;padding-right:12px;'>
                                <img src='cid:pirnav-icon-flag' width='30' height='30' alt='' style='display:block;width:30px;height:30px;border:0;' />
                              </td>
                              <td valign='top'>
                                <div style='font-size:14px;font-weight:700;color:#0f172a;margin-bottom:2px;'>Final Updates</div>
                                <div style='font-size:13px;line-height:1.45;color:#475569;'>We will share timely feedback and next steps soon after your interview.</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- CTA Button -->
                <tr>
                  <td align='center' style='padding:22px 0 20px 0;'>
                    <a class='mob-cta' href='{safeActionUrl}' target='_blank' rel='noopener noreferrer' style='display:inline-block;background-color:#094574;background-image:linear-gradient(90deg,#083c6b 0%,#0b7286 100%);color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;padding:13px 34px;border-radius:999px;text-align:center;'>
                      View Application Details &rarr;
                    </a>
                  </td>
                </tr>

                <tr>
                  <td style='font-size:14px;line-height:1.65;color:#334155;padding:0 0 18px 0;'>
                    Thank you for your interest in building your career with PIRNAV. We look forward to speaking with you soon!
                  </td>
                </tr>

                <!-- Sign-Off -->
                <tr>
                  <td style='border-left:3px solid #0d9488;padding-left:14px;'>
                    <div style='font-size:13.5px;color:#475569;line-height:1.45;'>Best Regards,</div>
                    <div style='font-size:14px;font-weight:700;color:#0f172a;line-height:1.45;'>Talent Acquisition Team</div>
                    <div style='font-size:13.5px;color:#334155;line-height:1.45;'>PIRNAV Software Solutions Pvt. Ltd.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Dark Navy-Teal Footer -->
          <tr>
            <td style='background-color:#061f38;background-image:linear-gradient(115deg,#061f38 0%,#083a5c 58%,#0b6476 100%);padding:18px 24px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td valign='middle' align='left' class='mob-stack-td mob-center' style='padding-right:12px;'>
                    <img src='cid:pirnav-logo-white' width='120' alt='PIRNAV Software Solutions' style='display:inline-block;width:120px;height:auto;border:0;' />
                  </td>
                  <td valign='middle' align='left' class='mob-stack-td mob-center mob-ref-row' style='font-size:12px;line-height:1.6;color:#dbeafe;padding:0 12px;'>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0' class='mob-center-table' style='margin:0;'>
                      <tr>
                        <td valign='middle' style='padding-right:6px;'>
                          <img src='cid:pirnav-icon-pin' width='14' height='14' alt='' style='display:block;width:14px;height:14px;border:0;' />
                        </td>
                        <td valign='middle' style='color:#e2e8f0;font-size:12px;'>India &nbsp;|&nbsp; USA &nbsp;|&nbsp; UK &nbsp;|&nbsp; Canada</td>
                      </tr>
                      <tr>
                        <td valign='middle' style='padding-right:6px;padding-top:3px;'>
                          <img src='cid:pirnav-icon-mail-white' width='14' height='14' alt='' style='display:block;width:14px;height:14px;border:0;' />
                        </td>
                        <td valign='middle' style='padding-top:3px;'>
                          <a href='mailto:careers@pirnav.com' style='color:#e2e8f0;text-decoration:none;font-size:12px;'>careers@pirnav.com</a>
                        </td>
                      </tr>
                      <tr>
                        <td valign='middle' style='padding-right:6px;padding-top:3px;'>
                          <img src='cid:pirnav-icon-globe' width='14' height='14' alt='' style='display:block;width:14px;height:14px;border:0;' />
                        </td>
                        <td valign='middle' style='padding-top:3px;'>
                          <a href='{safeSiteUrl}' style='color:#e2e8f0;text-decoration:none;font-size:12px;'>www.pirnav.com</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign='middle' align='right' class='mob-stack-td mob-center mob-ref-row' style='white-space:nowrap;'>
                    <a href='https://www.linkedin.com/company/pirnav/posts/?feedView=all' style='display:inline-block;text-decoration:none;margin-right:6px;'>
                      <img src='cid:pirnav-icon-linkedin' width='26' height='26' alt='LinkedIn' style='display:inline-block;width:26px;height:26px;border:0;' />
                    </a>
                    <a href='{safeSiteUrl}' style='display:inline-block;text-decoration:none;'>
                      <img src='cid:pirnav-icon-globe' width='26' height='26' alt='Website' style='display:inline-block;width:26px;height:26px;border:0;' />
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>";

            var subject = $"Congratulations! You\u2019ve Been Shortlisted \u2013 {jobTitle} | PIRNAV";
            var preheader = $"Great news {displayName}! You have been shortlisted for {jobTitle} ({referenceNumber}) at PIRNAV.";
            var htmlBody = EmailTemplateHelper.WrapResponsiveEmailDocument(
                $"Shortlisted for {jobTitle} - PIRNAV",
                preheader,
                innerRows);

            var textBody = $"Congratulations, {displayName}!\n\n" +
                           $"We are pleased to share that your application for {jobTitle} ({referenceNumber}) has been shortlisted for the next stage of the hiring process at PIRNAV Software Solutions Pvt. Ltd.\n\n" +
                           $"Application Status: Shortlisted\n" +
                           $"You have successfully progressed to the next stage.\n\n" +
                           $"What Happens Next:\n" +
                           $"1. Interview Scheduling: Our recruitment team will contact you shortly with your interview schedule and meeting details.\n" +
                           $"2. Interview Discussion: A focused conversation to explore your technical expertise, experience, and fit for the role.\n" +
                           $"3. Final Updates: We will share timely feedback and next steps soon after your interview.\n\n" +
                           $"View Details: {applicationDetailsUrl}\n\n" +
                           $"Thank you for your interest in building your career with PIRNAV.\n\n" +
                           $"Best Regards,\nTalent Acquisition Team\nPIRNAV Software Solutions Pvt. Ltd.";

            return new CareersRenderedEmail(subject, htmlBody, textBody);
        }

        public static CareersRenderedEmail BuildCandidateRejectedEmail(
            JobApplication application,
            string jobTitle,
            string referenceNumber,
            string baseUrl)
        {
            var normalizedBase = baseUrl.TrimEnd('/');
            var publicSiteUrl = EmailTemplateHelper.ResolvePublicSiteUrl(normalizedBase);
            var careersUrl = $"{publicSiteUrl}/careers";

            var displayName = FormatCandidateName(application.Name);
            var safeName = WebUtility.HtmlEncode(displayName);
            var safeJobTitle = WebUtility.HtmlEncode(jobTitle);
            var safeRef = WebUtility.HtmlEncode(referenceNumber);
            var safeCareersUrl = WebUtility.HtmlEncode(careersUrl);
            var safeSiteUrl = WebUtility.HtmlEncode(publicSiteUrl);

            var innerRows = $@"
          <!-- Clean Top Brand Bar -->
          <tr>
            <td style='background-color:#ffffff;padding:16px 26px 12px 26px;border-bottom:1px solid #edf3f8;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' class='mob-stack-td'>
                    <img src='cid:pirnav-logo-dark' width='148' alt='PIRNAV Software Solutions Pvt. Ltd.' class='mob-logo' style='display:block;width:148px;max-width:100%;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-stack-td mob-header-links' style='font-size:13px;font-weight:600;color:#0f2544;'>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0' style='display:inline-table;'>
                      <tr>
                        <td valign='middle' style='padding-right:6px;'>
                          <img src='cid:pirnav-icon-user' width='18' height='18' alt='' style='display:block;width:18px;height:18px;border:0;' />
                        </td>
                        <td valign='middle' style='font-size:12.5px;font-weight:600;color:#1e293b;'>Careers at PIRNAV</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Soft Sky-Blue Hero Banner -->
          <tr>
            <td style='background-color:#e6f4fc;background-image:linear-gradient(155deg,#f4fafe 0%,#e3f1fc 65%,#d3ebfa 100%);padding:22px 26px 8px 26px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td valign='middle' class='mob-stack-td' style='padding-right:16px;'>
                    <h1 class='mob-hero-title' style='margin:0 0 10px 0;font-size:27px;line-height:1.18;font-weight:800;color:#0b395c;letter-spacing:-0.02em;'>
                      Thank You for<br />Your Application
                    </h1>
                    <table role='presentation' cellpadding='0' cellspacing='0' border='0' style='margin-bottom:12px;'>
                      <tr>
                        <td style='width:52px;height:4px;background-color:#0d9488;border-radius:99px;font-size:0;line-height:0;'>&nbsp;</td>
                      </tr>
                    </table>
                    <p style='margin:0;font-size:14px;line-height:1.55;color:#334155;'>
                      We appreciate the time and effort you invested in applying for a position with us.
                    </p>
                  </td>
                  <td align='right' valign='middle' width='175' class='mob-stack-td mob-center' style='width:175px;'>
                    <img src='cid:pirnav-reject-envelope' width='168' alt='Application Update' class='mob-hero-img' style='display:block;width:168px;max-width:100%;height:auto;border:0;margin-left:auto;' />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Soft Curved Wave Transition -->
          <tr>
            <td style='background-color:#ffffff;padding:0;line-height:0;font-size:0;'>
              <img src='cid:pirnav-soft-wave-divider' alt='' class='mob-full-img' style='display:block;width:100%;max-width:640px;height:auto;border:0;' />
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td class='mob-pad' style='padding:12px 28px 26px 28px;background-color:#ffffff;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td style='font-size:16px;font-weight:700;color:#0f172a;padding:0 0 14px 0;'>
                    Dear {safeName},
                  </td>
                </tr>

                <!-- Decision Callout Strip -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#eaf3fb;border:1px solid #d2e4f5;border-radius:12px;padding:14px 16px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td valign='top' width='34' style='width:34px;padding-right:10px;'>
                          <img src='cid:pirnav-icon-info' width='24' height='24' alt='Update' style='display:block;width:24px;height:24px;border:0;margin-top:2px;' />
                        </td>
                        <td valign='middle' style='font-size:14.5px;line-height:1.5;font-weight:700;color:#0f2544;'>
                          After careful review of your application for <span style='color:#0b5d82;'>{safeJobTitle}</span>, we have decided to move forward with other candidates whose experience more closely aligns with our current requirements.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style='font-size:14.5px;line-height:1.68;color:#334155;padding:16px 0 20px 0;'>
                    This selection process was highly competitive, and we sincerely appreciate your interest in joining <strong style='color:#0f172a;'>PIRNAV Software Solutions Pvt. Ltd.</strong> Please note that your profile (<span style='font-family:Consolas,Menlo,monospace;font-size:13px;color:#0b4c7a;font-weight:700;'>{safeRef}</span>) was thoughtfully reviewed, and we encourage you to explore other openings that align with your skills and experience.
                  </td>
                </tr>

                <!-- Explore Other Opportunities CTA -->
                <tr>
                  <td align='center' style='padding:4px 0 22px 0;'>
                    <a class='mob-cta' href='{safeCareersUrl}' target='_blank' rel='noopener noreferrer' style='display:inline-block;background-color:#065a82;background-image:linear-gradient(90deg,#084b76 0%,#0b7286 100%);color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;padding:13px 32px;border-radius:999px;text-align:center;'>
                      Explore Other Opportunities &rarr;
                    </a>
                  </td>
                </tr>

                <tr>
                  <td style='font-size:14px;line-height:1.65;color:#334155;padding:0 0 16px 0;'>
                    We wish you continued growth and every success in your career journey.
                  </td>
                </tr>

                <tr>
                  <td style='padding:0 0 6px 0;'>
                    <div style='font-size:13.5px;color:#475569;line-height:1.45;'>Warm regards,</div>
                    <div style='font-size:14.5px;font-weight:700;color:#0f2544;line-height:1.45;'>PIRNAV Talent Acquisition Team</div>
                    <div style='font-size:13.5px;color:#334155;line-height:1.45;'>PIRNAV Software Solutions Pvt. Ltd.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Light Footer Row -->
          <tr>
            <td style='background-color:#ffffff;border-top:1px solid #e6eef5;padding:14px 26px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' class='mob-stack-td mob-center'>
                    <img src='cid:pirnav-logo-dark' width='124' alt='PIRNAV' style='display:inline-block;width:124px;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-stack-td mob-center mob-ref-row' style='white-space:nowrap;'>
                    <a href='https://www.linkedin.com/company/pirnav/posts/?feedView=all' style='display:inline-block;text-decoration:none;background-color:#0b395c;border-radius:8px;padding:4px;line-height:0;margin-right:6px;'>
                      <img src='cid:pirnav-icon-linkedin' width='22' height='22' alt='LinkedIn' style='display:block;width:22px;height:22px;border:0;' />
                    </a>
                    <a href='{safeSiteUrl}' style='display:inline-block;text-decoration:none;background-color:#0b395c;border-radius:8px;padding:4px;line-height:0;'>
                      <img src='cid:pirnav-icon-globe' width='22' height='22' alt='Website' style='display:block;width:22px;height:22px;border:0;' />
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Dark Teal Bottom Ribbon -->
          <tr>
            <td align='center' style='background-color:#06233d;background-image:linear-gradient(95deg,#06233d 0%,#084b6b 55%,#0b6d7c 100%);padding:12px 24px;'>
              <table role='presentation' cellpadding='0' cellspacing='0' border='0' align='center'>
                <tr>
                  <td valign='middle' style='padding-right:7px;'>
                    <img src='cid:pirnav-icon-pin' width='14' height='14' alt='' style='display:block;width:14px;height:14px;border:0;' />
                  </td>
                  <td valign='middle' style='font-size:12px;color:#e2e8f0;font-weight:500;'>
                    India &nbsp;|&nbsp; USA &nbsp;|&nbsp; UK &nbsp;|&nbsp; Canada &nbsp;&middot;&nbsp;
                    <a href='mailto:careers@pirnav.com' style='color:#94e2ea;text-decoration:none;'>careers@pirnav.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>";

            var subject = $"Thank You for Your Application \u2013 {jobTitle} | PIRNAV";
            var preheader = $"Update regarding your application for {jobTitle} ({referenceNumber}) at PIRNAV.";
            var htmlBody = EmailTemplateHelper.WrapResponsiveEmailDocument(
                $"Application Update - {referenceNumber}",
                preheader,
                innerRows);

            var textBody = $"Dear {displayName},\n\n" +
                           $"Thank you for applying for the {jobTitle} position ({referenceNumber}) at PIRNAV Software Solutions Pvt. Ltd.\n\n" +
                           $"After careful review of your application, we have decided to move forward with other candidates whose experience more closely aligns with our current requirements.\n\n" +
                           $"This selection process was highly competitive, and we sincerely appreciate your interest in joining PIRNAV. We encourage you to explore other openings that align with your skills and experience.\n\n" +
                           $"Explore Other Opportunities: {careersUrl}\n\n" +
                           $"We wish you continued growth and every success in your career journey.\n\n" +
                           $"Warm regards,\nPIRNAV Talent Acquisition Team\nPIRNAV Software Solutions Pvt. Ltd.";

            return new CareersRenderedEmail(subject, htmlBody, textBody);
        }

        private static string FormatCandidateName(string? rawName)
        {
            if (string.IsNullOrWhiteSpace(rawName))
            {
                return "Candidate";
            }

            var cleaned = string.Join(" ", rawName.Split(new[] { ' ', '\t', '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries));
            return System.Globalization.CultureInfo.InvariantCulture.TextInfo.ToTitleCase(cleaned.ToLowerInvariant());
        }

        private static string BuildDetailTableRows(IReadOnlyList<(string Cid, string Label, string ValueHtml)> rows)
        {
            var sb = new StringBuilder();
            sb.Append("<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>");
            for (var i = 0; i < rows.Count; i++)
            {
                var (cid, label, valueHtml) = rows[i];
                sb.Append($@"
                <tr>
                  <td valign='top' width='32' style='width:32px;padding:0 10px 11px 0;'>
                    <img src='cid:{cid}' width='24' height='24' alt='' style='display:block;width:24px;height:24px;border:0;' />
                  </td>
                  <td valign='top' width='142' class='mob-label-td' style='width:142px;padding:3px 10px 11px 0;font-size:13px;font-weight:700;color:#475569;line-height:1.35;'>
                    {WebUtility.HtmlEncode(label)}
                  </td>
                  <td valign='top' style='padding:3px 0 11px 0;font-size:13.5px;color:#0f172a;line-height:1.45;word-break:break-word;overflow-wrap:anywhere;'>
                    {valueHtml}
                  </td>
                </tr>");
            }
            sb.Append("</table>");
            return sb.ToString();
        }

        private static string FormatExperience(int? totalExperience)
        {
            if (!totalExperience.HasValue) return "Not specified";
            if (totalExperience.Value <= 0) return "Fresher";
            return totalExperience.Value == 1 ? "1 Year" : $"{totalExperience.Value}+ Years";
        }

        private static string FormatAppliedOnIst(DateTime utcDate)
        {
            var effectiveUtc = utcDate == default ? DateTime.UtcNow : DateTime.SpecifyKind(utcDate, DateTimeKind.Utc);
            var istOffset = TimeSpan.FromMinutes(330);
            var istTime = new DateTimeOffset(effectiveUtc, TimeSpan.Zero).ToOffset(istOffset);
            return $"{istTime:dd MMM yyyy, h:mm tt} IST";
        }

        private static string FormatFileSize(long bytes)
        {
            if (bytes <= 0) return "Attached";
            if (bytes >= 1024 * 1024)
            {
                return $"{bytes / (1024.0 * 1024.0):0.0} MB";
            }
            return $"{Math.Max(1, (int)Math.Round(bytes / 1024.0))} KB";
        }
    }
}
