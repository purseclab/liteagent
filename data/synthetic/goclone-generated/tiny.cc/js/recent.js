ready(function(){
	$('body').on('click', '#recent ul li a.tinyurl', function(e) {
	  var id = $(this).attr("data-short-id");
	  e.preventDefault();
	  recent_urls_widget.update(id);
	});

	$('body').on('click', '.remove-recent', function(e) {
	  var id = $('#recent ul li.selected a.tinyurl').attr('data-short-id');
	  e.preventDefault();
	  recent_urls_widget.remove(id);
	});

	var clipboard = new ClipboardJS('.copy-recent-url');
	var copy_id = 0;
	clipboard.on('success', function(e) {
		copy_id++;
		var offset = $(e.trigger).offset();
		$('body').append('<span class="fade-buble" id="copy'+copy_id+'" style="left:'+offset.left+'px;top:'+offset.top+'px">'+'OK'+'</span>');
		setTimeout(function(){
			$('#copy'+copy_id).remove();
		}, 1000);
	});
});
