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
