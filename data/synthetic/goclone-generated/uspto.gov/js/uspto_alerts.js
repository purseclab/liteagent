(function(Drupal, $, cookies, once) {
  Drupal.behaviors.uspto_alerts = {
    attach: function (context, settings) {
      // Var to hold alert message from JSON.
      var jsonMessage = '';

      $.ajax({
        async: false,
        url: '/alerts.json',
        dataType: 'json',
        success: function (data) {
          // Store alert message in global variable for later use.
          jsonMessage = data.alert;
        },
        error: function (jqXHR, textStatus, errorThrown) {
          console.log(errorThrown);
        }
      });

      $(".region-highlighted .alert", context).each(function(index, block) {
        const alertWrapper = $(block).parents('.block');
        const alertWrapperId = alertWrapper.attr("id");

        // Show alert only if alertWrapperId is not in the cookie and not set to "closed".
        if (cookies.get(alertWrapperId) !== "closed") {
          // Add global alert message from JSON.
          $(alertWrapper).find('.block .container .field--name-field-global-alert').html(jsonMessage);

          // Show alert element which by default set to display:none look at uspto_alerts.module.
          $(alertWrapper).show();

          // Add close button and functionality.
          Drupal.behaviors.uspto_alerts.addClose(block);
        }
      });

      // If a link exists in global alert text, clicking on link should dismiss the alert.
      $(once('global-alert-link', '.header-highlighted-global .field--name-field-global-alert a', context)).on('click', function () {
        var alert_wrp = $(this).closest('.alert');
        if (alert_wrp.length && alert_wrp.find('.close').length) {
          alert_wrp.find('.close').trigger('click');
        }
      });
    },
    addClose: function(element) {
      // Add close button.
      var parentWrp = $(element).parents('.uspto-alert');
      if (parentWrp.length == 0 || (parentWrp && parentWrp.data('disable-close') != true)) {
		if (!document.body.classList.contains('ds-2')) {
			$(element).prepend(
				'<button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>'
			);
		} else {
			$(element).append(
				'<button type="button" class="close ml-3" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">Close</span></button>'
			);
		}			
      }

      // Add event listener for close button.
      $(element)
        .find(".close")
        .click(function(event) {
          event.preventDefault();

          // Get the id of the alert wrapper. alertWrapperId contains node id and alert version.
          const alertWrapperId = $(element)
            .parents('.block')
            .attr("id");

          // Smooth fade out close.
          $(element).fadeOut("slow", function() {
            $(element).remove();

            // Set 'closed' as cookie value for alertWrapperId contains node id and alert version.
            cookies.set(alertWrapperId, "closed", {
              expires: 7,
              path: '/'
            });
          });
        });
    }
  };
})(Drupal, jQuery, window.Cookies, once);
