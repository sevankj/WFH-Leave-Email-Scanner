function generateWFHLeaveReportPDF() {
  const threads = GmailApp.search('subject:(WFH OR Leave) newer_than:31d');
  const weeklyData = [];
  const monthlyData = [];

  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);

  // Folder to store WFH reason text files
  const folderName = 'WFH-Reasons-Export';
  let folder;
  const folders = DriveApp.getFoldersByName(folderName);
  folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

  threads.forEach(thread => {
    const messages = thread.getMessages();
    messages.forEach(message => {
      const date = message.getDate();
      const subject = message.getSubject();
      const sender = message.getFrom().match(/(.*)<.*>/)?.[1].trim() || message.getFrom();
      const body = message.getPlainBody();
      const snippet = body.substring(0, 150).replace(/\n/g, ' ').replace(/\s+/g, ' ');

      const row = {
        date: date.toDateString(),
        sender,
        subject,
        reason: snippet
      };

      // Save to text file in Drive
      const timestamp = date.toISOString().replace(/[:.]/g, '-');
      const fileName = `wfh_reason_${timestamp}_${sender}.txt`;
      const fileContent = `Date: ${date.toDateString()}\nSender: ${sender}\nSubject: ${subject}\nReason:\n${snippet}`;
      folder.createFile(fileName, fileContent);

      if (date > oneWeekAgo) weeklyData.push(row);
      monthlyData.push(row);
    });
  });

  function buildTable(title, data) {
    if (data.length === 0) return `<h3>${title}</h3><p>No entries</p>`;
    let rows = data.map(row => `
      <tr>
        <td>${row.sender}</td>
        <td>${row.date}</td>
        <td>${row.subject}</td>
        <td>${row.reason}</td>
      </tr>
    `).join('');
    return `
      <h3>${title} (Count: ${data.length})</h3>
      <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%;">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date</th>
            <th>Subject</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table><br>`;
  }

  const htmlContent = `
    <html>
      <body>
        <h2>WFH / Leave Summary</h2>
        ${buildTable('Weekly (Last 7 Days)', weeklyData)}
        ${buildTable('Monthly (Last 31 Days)', monthlyData)}
      </body>
    </html>
  `;

  const blob = Utilities.newBlob(htmlContent, 'text/html', 'WFH_Leave_Report.html')
                        .getAs('application/pdf')
                        .setName('WFH_Leave_Report.pdf');

  // Send PDF to the active Google account (placeholder, no personal email)
  GmailApp.sendEmail(Session.getActiveUser().getEmail(), 'WFH / Leave Summary Report (PDF)', '', {
    attachments: [blob]
  });
}