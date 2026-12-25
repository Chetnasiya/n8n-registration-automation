var POST_URL = "YOUR_N8N_WEBHOOK_URL";

function onSubmit(e) {
    var latestResponse = e && e.response;
    if (!latestResponse) {
        var form = FormApp.getActiveForm();
        var allResponses = form.getResponses();
        if (allResponses.length === 0) {
            throw new Error("No form responses found. Submit the form at least once before running this function.");
        }
        latestResponse = allResponses[allResponses.length - 1];
    }
    var response = latestResponse.getItemResponses();
    var payload = {}
    for (var i= 0; i < response.length; i++){
        var question = response[i].getItem().getTitle();
        var answer = response[i].getResponse();
        payload[question] = answer;
    }

    var options = {
        "method": "post",
        "contentType": "application/json",
        "payload": JSON.stringify(payload)

    };
UrlFetchApp.fetch(POST_URL, options);
};  