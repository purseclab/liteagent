
var page_dialog_widget = {
	form_element: null,
	successCallback: null,
	errorCallback: null,
	submitLabel: 'Submit',
	
	submit: function(form)
	{
		var self = this;
		var postFormPath = $(form).attr("action");
		$('.page-submit',form).addClass('loading').val('').attr('disabled', 'disabled');
		$('.response',form).hide();
		$("#busy-indicator").show();
		
		var request = {
			type: 'post',
			dataType: 'json',
			url: postFormPath,
			success: function(data) {
				$("#busy-indicator").hide();
				self.submit_success(data);
			},
			error: function(a,b,c){
				$("#busy-indicator").hide();
				self.submit_error(a,b,c);
			}
		};
		
		if($.fn.ajaxSubmit){
			$(form).ajaxSubmit(request);
		}else{
			request.data = $(form).serialize();
			$.ajax(request);
		}		
	},
	
	submit_success: function(data)
	{
		var self = this;
		
		if(data._signature){
			$('[name=_signature]',self.form_element).val(data._signature);
		}
		
		if (data.status > 0 || data.error===null) {
			if(self.successCallback){
				self.successCallback(data);
			}
			
			if(self.autocloseAfter){
				setTimeout(function(){ self.close(); },self.autocloseAfter);
			}
			$('.page-submit',self.form_element).removeClass('loading').val(
				self.submitLabel).prop('disabled', false);
			$('.response',self.form_element).removeClass('error').addClass(
				'success').html(data.message).show();
		} else {
			if(self.errorCallback){ self.errorCallback(data); };
			$('.page-submit',self.form_element).removeClass('loading').val(
				'oops! try again').prop('disabled', false);
			$('.response',self.form_element).removeClass('success').addClass(
				'error').html(data.message || data.error).show();
		}
	},
	
	submit_error: function(a,b,c)
	{
		var self = this;
		if(self.errorCallback){ self.errorCallback(a,b,c); };
		$('.page-submit',self.form_element).removeClass('loading')
			.val(self.submitLabel).prop('disabled', false);
		$('.response',self.form_element).removeClass('success')
			.addClass('error').html(b).show();
	},
	
	init: function(form_element)
	{
		var self = this;
		this.form_element = form_element;
		this.submitLabel = $('.page-submit',form_element).val(); 
		$(form_element).unbind('submit').submit(
			function(e)
			{
				e.preventDefault();
				self.submit(this); 
			}
		);
	}
};
