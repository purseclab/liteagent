var a2a_config = a2a_config || {};
a2a_config.templates = a2a_config.templates || {};
a2a_config.templates.twitter = {
    text: "${link}",
};

ready(function(){
	recent_urls_widget.init(1);
	recent_urls_widget.update();
	page_dialog_widget.init('#create');
	
	page_dialog_widget.successCallback = function(data){
		var form = $("#create");
		if(data.status > 0){
			recent_urls_widget.add(data.id, data.secret);
			$("input[type=reset]",form).trigger('click');
            $('#create-submit').removeClass('loading').removeAttr('disabled').val('Shorten');
            $('#create-response').removeClass('error').addClass('success').html(data.message);
		}
	};
	
	page_dialog_widget.errorCallback = function(data){
		$('#create-submit').removeClass('loading').removeAttr('disabled').val('Shorten');
        $('#create-response').removeClass('success').addClass('error').html(data.message).show();
	}
	
	
});
