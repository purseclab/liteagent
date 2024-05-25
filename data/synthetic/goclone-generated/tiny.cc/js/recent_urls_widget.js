var recent_urls_widget = {
	user_id: null,
	update: function(active_id)
	{
		var stored = localStorage.getItem("recent_urls_"+this.user_id);
		if(!stored){
			$("#recent-container").html('');
			return;
		};
		
		var ids = JSON.parse(stored);
		$.ajax({
			url: surl+"url/recent",
			data: {ids:ids, active_id: active_id},
			type:'get',
			dataType:'html',
			success:function(html){
				$("#recent-container").html(html);
				if(active_id && active_id != ''){
					$("#tinyurl").focus();
				}
				if(html){
					$(".hide-on-recent").hide();
				}
				if(typeof a2a != 'undefined'
					&& a2a.init_all){
					a2a.init_all();
				}
			}
		});
	},
 
	remove: function(id) 
	{
		var stored = localStorage.getItem("recent_urls_"+this.user_id);
		if(!stored){
			return;
		};
		var ids = JSON.parse(stored);
		var index = -1;
		for(var i=0; i<ids.length; i++){
			if(ids[i].id && ids[i].id == id){
				index=i;
				break;
			}else if(ids[i] == id){
				index=i;
				break;
			}
		}
		
		//ids.indexOf(id);
		if(index != -1){
			ids.splice(index,1);
			localStorage.setItem("recent_urls_"+this.user_id, JSON.stringify(ids));
			this.update();
		}
	},
	
	remove_all: function()
	{
		localStorage.setItem("recent_urls_"+this.user_id, JSON.stringify([]));
		this.update();
	},
	
	add: function(id, secret)
	{
		var stored = localStorage.getItem("recent_urls_"+this.user_id);
		var ids;
		if(stored){
			ids = JSON.parse(stored);
		}
		
		if(!ids){
			ids = [];
		}
		ids.splice(0,0,{id:id, secret:secret});
		while(ids.length > 10){
			ids.pop();
		}
		localStorage.setItem("recent_urls_"+this.user_id, JSON.stringify(ids));
		this.update(id);
	},
	
	init: function(user_id)
	{
		this.user_id = user_id;
	},
	
	attach_anonimous: function(callback)
	{
		var self = this;
		
		do{
		
			if(this.user_id == 1){
				break;
			}
				
			var stored = localStorage.getItem("recent_urls_1");
				
			if(!stored){
				break;
			}
			
			recent = JSON.parse(stored);

			if(!recent){
				break;
			}
			
			$.ajax({
				url: surl+"url/attach_anonimous",
				data: {recent:recent},
				type:'post',
				dataType:'json',
				success:function(data){
					localStorage.removeItem("recent_urls_1");
					for(var item in recent){
						self.add(recent[item].id, null);
					}
					callback();
				}
			});
		
		}while(false);
		
		callback();
	}
};
