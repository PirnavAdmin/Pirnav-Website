using System.Net;
using Pirnav.API.Helpers;

namespace Pirnav.API.Services
{
    public record ContactRenderedEmail(string Subject, string HtmlBody, string TextBody);

    public static class ContactEmailTemplateService
    {
        public static ContactRenderedEmail BuildVisitorAcknowledgementEmail(
            string visitorName,
            string visitorEmail,
            string subjectText,
            string messageText,
            string baseUrl,
            string supportEmail = "contact@pirnav.com",
            string supportPhone = "040-35339312")
        {
            var normalizedBase = string.IsNullOrWhiteSpace(baseUrl)
                ? "https://www.pirnav.com"
                : baseUrl.TrimEnd('/');
            var publicSiteUrl = EmailTemplateHelper.ResolvePublicSiteUrl(normalizedBase);
            var servicesUrl = $"{publicSiteUrl}/services";

            var safeName = WebUtility.HtmlEncode(visitorName.Trim());
            var safeEmail = WebUtility.HtmlEncode(visitorEmail.Trim());
            var safeSubject = WebUtility.HtmlEncode(subjectText.Trim());
            var safeMessage = WebUtility.HtmlEncode(messageText.Trim())
                .Replace("\r\n", "\n")
                .Replace("\n", "<br />");
            var safeServicesUrl = WebUtility.HtmlEncode(servicesUrl);
            var safeSupportEmail = WebUtility.HtmlEncode(supportEmail.Trim());
            var safeSupportPhone = WebUtility.HtmlEncode(supportPhone.Trim());
            var safePhoneHref = WebUtility.HtmlEncode(supportPhone.Replace("-", "").Replace(" ", "").Trim());

            var detailRowsHtml = $@"
                      <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                        <tr>
                          <td class='mob-label-td' width='124' valign='top' style='width:124px;padding:7px 10px 7px 0;font-size:13px;font-weight:600;color:#475569;vertical-align:top;'>
                            <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                              <tr>
                                <td valign='middle' style='padding-right:7px;'>
                                  <img src='cid:pirnav-icon-user' width='17' height='17' alt='' style='display:block;width:17px;height:17px;border:0;' />
                                </td>
                                <td valign='middle' style='font-size:13px;font-weight:600;color:#475569;'>Name</td>
                              </tr>
                            </table>
                          </td>
                          <td valign='top' style='padding:7px 0;font-size:13.5px;color:#0f172a;font-weight:600;line-height:1.45;word-break:break-word;'>{safeName}</td>
                        </tr>
                        <tr>
                          <td class='mob-label-td' width='124' valign='top' style='width:124px;padding:7px 10px 7px 0;font-size:13px;font-weight:600;color:#475569;vertical-align:top;'>
                            <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                              <tr>
                                <td valign='middle' style='padding-right:7px;'>
                                  <img src='cid:pirnav-icon-email' width='17' height='17' alt='' style='display:block;width:17px;height:17px;border:0;' />
                                </td>
                                <td valign='middle' style='font-size:13px;font-weight:600;color:#475569;'>Email</td>
                              </tr>
                            </table>
                          </td>
                          <td valign='top' style='padding:7px 0;font-size:13.5px;line-height:1.45;word-break:break-all;'>
                            <a href='mailto:{safeEmail}' style='color:#0b7286;text-decoration:underline;word-break:break-all;'>{safeEmail}</a>
                          </td>
                        </tr>
                        <tr>
                          <td class='mob-label-td' width='124' valign='top' style='width:124px;padding:7px 10px 7px 0;font-size:13px;font-weight:600;color:#475569;vertical-align:top;'>
                            <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                              <tr>
                                <td valign='middle' style='padding-right:7px;'>
                                  <img src='cid:pirnav-icon-info' width='17' height='17' alt='' style='display:block;width:17px;height:17px;border:0;' />
                                </td>
                                <td valign='middle' style='font-size:13px;font-weight:600;color:#475569;'>Subject</td>
                              </tr>
                            </table>
                          </td>
                          <td valign='top' style='padding:7px 0;font-size:13.5px;color:#0f172a;line-height:1.45;word-break:break-word;'>{safeSubject}</td>
                        </tr>
                        <tr>
                          <td class='mob-label-td' width='124' valign='top' style='width:124px;padding:7px 10px 0 0;font-size:13px;font-weight:600;color:#475569;vertical-align:top;'>
                            <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                              <tr>
                                <td valign='middle' style='padding-right:7px;'>
                                  <img src='cid:pirnav-icon-notes' width='17' height='17' alt='' style='display:block;width:17px;height:17px;border:0;' />
                                </td>
                                <td valign='middle' style='font-size:13px;font-weight:600;color:#475569;'>Message</td>
                              </tr>
                            </table>
                          </td>
                          <td valign='top' style='padding:7px 0 0 0;font-size:13.5px;color:#334155;line-height:1.55;word-break:break-word;'>{safeMessage}</td>
                        </tr>
                      </table>";

            var innerRows = $@"
          <!-- Dark Navy-to-Teal Header -->
          <tr>
            <td style='background-color:#061829;background-image:linear-gradient(135deg,#061829 0%,#083448 65%,#0a4c5e 100%);padding:16px 24px 12px 24px;' class='mob-pad'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='left' valign='middle' class='mob-stack-td'>
                    <img src='cid:pirnav-logo-white' width='136' alt='PIRNAV Software Solutions' class='mob-logo' style='display:block;width:136px;max-width:100%;height:auto;border:0;' />
                  </td>
                  <td align='right' valign='middle' class='mob-stack-td mob-header-links' style='text-align:right;'>
                    <div style='font-size:13px;font-weight:700;color:#ffffff;line-height:1.3;'>Contact PIRNAV</div>
                    <div style='font-size:12px;color:#cbd5e1;line-height:1.35;'>Let&#39;s Connect</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Decorative Teal Wave with Success Envelope Icon -->
          <tr>
            <td style='background-color:#ffffff;padding:0;line-height:0;font-size:0;'>
              <img src='cid:pirnav-customer-wave' width='640' alt='Enquiry Received' style='display:block;width:100%;max-width:640px;height:auto;border:0;' />
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td class='mob-pad' style='padding:8px 28px 24px 28px;background-color:#ffffff;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td align='center' style='padding:0 0 6px 0;'>
                    <h1 class='mob-hero-title' style='margin:0;font-size:26px;line-height:1.25;font-weight:800;color:#0b1c2c;letter-spacing:-0.02em;'>Enquiry Received!</h1>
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
                    Thank you for reaching out to <strong style='color:#0f172a;'>PIRNAV Software Solutions</strong>. We&#39;ve received your enquiry and our team will review it shortly.
                  </td>
                </tr>

                <!-- Your Enquiry Details Card -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f9fbfd;border:1px solid #d5e2ea;border-radius:12px;padding:16px 18px 16px 18px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='padding:0 0 10px 0;border-bottom:1px solid #e4edf3;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:9px;'>
                                <img src='cid:pirnav-icon-notes' width='22' height='22' alt='' style='display:block;width:22px;height:22px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:15px;font-weight:700;color:#0f172a;'>
                                Your Enquiry Details
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:10px 0 0 0;'>
                          {detailRowsHtml}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr><td height='16' style='height:16px;font-size:0;line-height:0;'>&nbsp;</td></tr>

                <!-- What Happens Next? 3-Step Section -->
                <tr>
                  <td class='mob-card-pad' style='background-color:#f8fbfd;border:1px solid #d5e2ea;border-radius:12px;padding:16px 18px 18px 18px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td style='padding:0 0 14px 0;border-bottom:1px solid #e4edf3;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:9px;'>
                                <img src='cid:pirnav-icon-product' width='22' height='22' alt='' style='display:block;width:22px;height:22px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:14.5px;font-weight:700;color:#0f172a;'>
                                What Happens Next?
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style='padding:14px 0 0 0;'>
                          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td width='33%' align='center' valign='top' class='mob-step-td' style='padding:0 8px;border-right:1px solid #e2ecf2;'>
                                <img src='cid:pirnav-step-check' width='38' height='38' alt='' style='display:block;width:38px;height:38px;border:0;margin:0 auto 8px auto;' />
                                <div class='mob-step-text' style='font-size:12.5px;font-weight:700;color:#15803d;line-height:1.35;'>Enquiry<br />Received</div>
                              </td>
                              <td width='34%' align='center' valign='top' class='mob-step-td' style='padding:0 8px;border-right:1px solid #e2ecf2;'>
                                <img src='cid:pirnav-step-review' width='38' height='38' alt='' style='display:block;width:38px;height:38px;border:0;margin:0 auto 8px auto;' />
                                <div class='mob-step-text' style='font-size:12.5px;font-weight:700;color:#0b7286;line-height:1.35;'>Team<br />Review</div>
                              </td>
                              <td width='33%' align='center' valign='top' class='mob-step-td' style='padding:0 8px;'>
                                <img src='cid:pirnav-step-interview' width='38' height='38' alt='' style='display:block;width:38px;height:38px;border:0;margin:0 auto 8px auto;' />
                                <div class='mob-step-text' style='font-size:12.5px;font-weight:700;color:#334155;line-height:1.35;'>We&#39;ll<br />Contact You</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Response Time Commitment -->
                <tr>
                  <td align='center' style='font-size:13px;line-height:1.5;color:#475569;padding:16px 8px 14px 8px;'>
                    Our team will respond within <strong style='color:#0f172a;'>24&ndash;48 business hours</strong>.
                  </td>
                </tr>

                <!-- CTA Button -->
                <tr>
                  <td align='center' style='padding:2px 0 18px 0;'>
                    <a class='mob-cta' href='{safeServicesUrl}' target='_blank' rel='noopener noreferrer' style='display:inline-block;background-color:#0b7286;background-image:linear-gradient(90deg,#0b7286,#0f8a9c);color:#ffffff;font-size:14.5px;font-weight:700;line-height:1.2;text-decoration:none;padding:12px 28px;border-radius:999px;text-align:center;'>
                      Explore Our Services &rarr;
                    </a>
                  </td>
                </tr>

                <!-- Need Help Bar -->
                <tr>
                  <td style='background-color:#edf6f8;border:1px solid #d5e8ed;border-radius:10px;padding:13px 16px;'>
                    <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                      <tr>
                        <td valign='middle' class='mob-stack-td' style='padding-right:10px;'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0'>
                            <tr>
                              <td valign='middle' style='padding-right:8px;'>
                                <img src='cid:pirnav-icon-headset' width='24' height='24' alt='' style='display:block;width:24px;height:24px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:13.5px;font-weight:700;color:#0f172a;white-space:nowrap;'>
                                Need Help?
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td align='right' valign='middle' class='mob-stack-td mob-left mob-ref-row'>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0' style='display:inline-table;'>
                            <tr>
                              <td valign='middle' style='padding-right:6px;'>
                                <img src='cid:pirnav-icon-email' width='18' height='18' alt='' style='display:block;width:18px;height:18px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:12.5px;padding-right:14px;'>
                                <a href='mailto:{safeSupportEmail}' style='color:#0b7286;text-decoration:none;font-weight:600;word-break:break-all;'>{safeSupportEmail}</a>
                              </td>
                            </tr>
                          </table>
                          <table role='presentation' cellpadding='0' cellspacing='0' border='0' style='display:inline-table;'>
                            <tr>
                              <td valign='middle' style='padding-right:6px;'>
                                <img src='cid:pirnav-icon-phone' width='18' height='18' alt='' style='display:block;width:18px;height:18px;border:0;' />
                              </td>
                              <td valign='middle' style='font-size:12.5px;font-weight:600;white-space:nowrap;'>
                                <a href='tel:{safePhoneHref}' style='color:#0f172a;text-decoration:none;font-weight:600;'>{safeSupportPhone}</a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          {EmailTemplateHelper.BuildDarkBrandFooterRow(publicSiteUrl)}";

            var emailSubject = "Thank you for contacting PIRNAV Software Solutions";
            var preheader = $"Hi {visitorName.Trim()}, thank you for reaching out to PIRNAV Software Solutions. We have received your enquiry.";
            var htmlBody = EmailTemplateHelper.WrapResponsiveEmailDocument(
                "Enquiry Received - PIRNAV Software Solutions",
                preheader,
                innerRows);

            var textBody = $"Hi {visitorName.Trim()},\n\n" +
                           $"Thank you for reaching out to PIRNAV Software Solutions. We've received your enquiry and our team will review it shortly.\n\n" +
                           $"Your Enquiry Details:\n" +
                           $"Name: {visitorName.Trim()}\n" +
                           $"Email: {visitorEmail.Trim()}\n" +
                           $"Subject: {subjectText.Trim()}\n" +
                           $"Message: {messageText.Trim()}\n\n" +
                           $"What Happens Next?\n" +
                           $"1. Enquiry Received\n" +
                           $"2. Team Review\n" +
                           $"3. We'll Contact You\n\n" +
                           $"Our team will respond within 24-48 business hours.\n" +
                           $"Explore Our Services: {servicesUrl}\n\n" +
                           $"Need Help? Email {supportEmail.Trim()} or call {supportPhone.Trim()}\n\n" +
                           $"Best regards,\nPIRNAV Software Solutions";

            return new ContactRenderedEmail(emailSubject, htmlBody, textBody);
        }
    }
}
