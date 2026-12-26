# Email signature
> A small gradient square and four short lines.

{{signature}}

## Put it in your email
| App | Where to paste it |
|---|---|
| Gmail | Settings, See all settings, General, Signature |
| Apple Mail | Mail, Settings, Signatures. Turn off "Always match my default message font". |
| Outlook | Settings, then search for Signatures |

Send yourself a test before you use it, and open it on a phone and a computer.

## Rules
[D] The logo is white on the dark gradient, in a 72 px square on the left.
[D] The square has square corners. This is the one place the continuous curve is not used.
[D] Four lines, in this order: name, role, email, website.
[D] Use your own address at opalink.ai, not contact@opalink.ai.
[D] The picture loads from the web address in the code. Never attach it or paste it in as a file, because it can then show up as an attachment.
[D] If an email app blocks the picture, a lilac `#E4E0E5` square with the word Opalink in black shows in its place.
[B] Text is Helvetica or Arial, because most email apps do not load Inter. The name is 16 px bold. The other lines are 13 px in `#7A7482`.
[B] Keep `opalink-signature.jpg` where it is. Emails already sent load the picture from that address.

## The code
For tools that take HTML. Change the parts in brackets.

```html HTML
<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:separate;border-spacing:0;">
  <tr>
    <td valign="middle" width="72" height="72" bgcolor="#e4e0e5" style="width:72px;height:72px;padding:0;background-color:#e4e0e5;">
      <a href="https://www.opalink.ai" style="color:#000000;text-decoration:none;"><img src="https://docs.opalink.ai/opalink-signature.jpg" width="72" height="72" alt="Opalink" border="0" style="display:block;border:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:72px;font-weight:bold;letter-spacing:-1px;color:#000000;text-align:center;text-indent:-16px;"></a>
    </td>
    <td width="16" style="width:16px;padding:0;font-size:1px;">&nbsp;</td>
    <td valign="middle" style="padding:0;vertical-align:middle;white-space:nowrap;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:17px;">
      <span style="font-size:16px;line-height:21px;font-weight:bold;letter-spacing:-0.4px;">[Name]</span><br>
      <span style="color:#7a7482;">[Role]</span><br>
      <a href="mailto:[Email]" style="color:#7a7482;text-decoration:none;"><span style="color:#7a7482;text-decoration:none;">[Email]</span></a><br>
      <a href="https://www.opalink.ai" style="color:#7a7482;text-decoration:none;"><span style="color:#7a7482;text-decoration:none;">www.opalink.ai</span></a>
    </td>
  </tr>
</table>
```
