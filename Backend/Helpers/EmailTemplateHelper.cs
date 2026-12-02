using System.Net;

namespace Pirnav.API.Helpers
{
    public static class EmailTemplateHelper
    {
        public static string ResolvePublicSiteUrl(string baseUrl)
        {
            var isLocal = baseUrl.Contains("localhost", StringComparison.OrdinalIgnoreCase) ||
                          baseUrl.Contains("127.0.0.1", StringComparison.OrdinalIgnoreCase);
            return isLocal ? "https://www.pirnav.com" : baseUrl;
        }

        public static string BuildDarkBrandFooterRow(string publicSiteUrl)
        {
            var safeUrl = WebUtility.HtmlEncode(publicSiteUrl);
            return $@"
          <!-- Dark Navy Footer -->
          <tr>
            <td style='background-color:#061829;background-image:linear-gradient(135deg,#061829,#0a4c5e);padding:18px 24px;'>
              <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
                <tr>
                  <td valign='middle' align='left' class='mob-stack-td mob-center' style='padding-right:12px;'>
                    <img src='cid:pirnav-logo-white' width='118' alt='PIRNAV' style='display:inline-block;width:118px;height:auto;border:0;' />
                  </td>
                  <td valign='middle' align='left' class='mob-stack-td mob-center mob-ref-row' style='font-size:12px;line-height:1.45;color:#cbd5e1;padding:0 12px;'>
                    Building practical, people-centric technology solutions for modern businesses.
                  </td>
                  <td valign='middle' align='right' class='mob-stack-td mob-center mob-ref-row' style='white-space:nowrap;'>
                    <a href='https://www.linkedin.com/company/pirnav/posts/?feedView=all' style='display:inline-block;text-decoration:none;margin-right:6px;'>
                      <img src='cid:pirnav-icon-linkedin' width='26' height='26' alt='LinkedIn' style='display:inline-block;width:26px;height:26px;border:0;' />
                    </a>
                    <a href='{safeUrl}' style='display:inline-block;text-decoration:none;'>
                      <img src='cid:pirnav-icon-globe' width='26' height='26' alt='Website' style='display:inline-block;width:26px;height:26px;border:0;' />
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>";
        }

        public static string WrapResponsiveEmailDocument(string title, string preheader, string innerRowsHtml)
        {
            var safeTitle = WebUtility.HtmlEncode(title);
            return $@"<!DOCTYPE html>
<html lang='en' xmlns='http://www.w3.org/1999/xhtml'>
<head>
  <meta charset='utf-8' />
  <meta name='viewport' content='width=device-width, initial-scale=1.0' />
  <meta http-equiv='X-UA-Compatible' content='IE=edge' />
  <meta name='x-apple-disable-message-reformatting' />
  <title>{safeTitle}</title>
  <style type='text/css'>
    body, table, td, p, a {{ -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }}
    table, td {{ mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }}
    img {{ -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; max-width: 100%; }}
    @media only screen and (max-width: 620px) {{
      .outer-pad {{ padding: 10px 8px !important; }}
      .email-shell {{ width: 100% !important; max-width: 100% !important; table-layout: fixed !important; border-radius: 10px !important; }}
      .mob-pad {{ padding: 16px 15px !important; }}
      .mob-card-pad {{ padding: 14px 12px !important; }}
      .email-col {{ display: block !important; width: 100% !important; max-width: 100% !important; }}
      .col-pad-left {{ padding-right: 0 !important; }}
      .col-pad-right {{ padding-left: 0 !important; padding-top: 2px !important; }}
      .mob-stack-td {{ display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; padding-left: 0 !important; padding-right: 0 !important; }}
      .mob-center {{ text-align: center !important; }}
      .mob-center-table {{ margin: 0 auto !important; }}
      .mob-left {{ text-align: left !important; }}
      .mob-hide {{ display: none !important; }}
      .mob-hero-title {{ font-size: 23px !important; line-height: 1.22 !important; }}
      .mob-hero-img {{ width: 170px !important; max-width: 100% !important; height: auto !important; margin: 14px auto 0 auto !important; }}
      .mob-full-img {{ width: 100% !important; max-width: 100% !important; height: auto !important; }}
      .mob-header-links {{ text-align: left !important; padding-top: 8px !important; font-size: 11.5px !important; }}
      .mob-ref-row {{ padding-top: 10px !important; }}
      .mob-cta {{ display: block !important; width: 100% !important; max-width: 100% !important; margin: 0 auto !important; padding: 12px 18px !important; font-size: 14px !important; box-sizing: border-box !important; }}
      .mob-logo {{ width: 124px !important; height: auto !important; }}
      .mob-label-td {{ width: 104px !important; font-size: 12px !important; }}
      .mob-step-td {{ padding: 0 4px !important; }}
      .mob-step-text {{ font-size: 11px !important; }}
    }}
  </style>
</head>
<body style='margin:0;padding:0;background-color:#edf2f7;font-family:-apple-system,BlinkMacSystemFont,""Segoe UI"",Roboto,Helvetica,Arial,sans-serif;color:#0f172a;'>
  <div style='display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;'>{preheader}</div>
  <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' bgcolor='#edf2f7' style='background-color:#edf2f7;width:100%;table-layout:fixed;'>
    <tr>
      <td align='center' class='outer-pad' style='padding:24px 12px;width:100%;'>
        <!--[if mso]>
        <table role='presentation' width='640' align='center' cellpadding='0' cellspacing='0' border='0'><tr><td>
        <![endif]-->
        <table role='presentation' class='email-shell' width='100%' cellpadding='0' cellspacing='0' border='0' style='max-width:640px;width:100%;table-layout:fixed;margin:0 auto;background-color:#ffffff;border-radius:14px;border:1px solid #d5e1ec;overflow:hidden;'>
          {innerRowsHtml}
        </table>
        <!--[if mso]>
        </td></tr></table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>";
        }
    }
}
