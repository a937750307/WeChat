(function(){
    function run(){
        try{
            var els = document.querySelectorAll('.edit-phone-time-year');
            if(!els || els.length===0) return;
            var endYear = new Date().getFullYear();
            for(var k=0;k<els.length;k++){
                var select = els[k];
                // find max year already present
                var opts = select.querySelectorAll('option');
                var maxYear = 0;
                for(var i=0;i<opts.length;i++){
                    var v = opts[i].value || opts[i].textContent || '';
                    var m = v.match(/(\d{4})年/);
                    if(m){
                        var y = parseInt(m[1],10);
                        if(y>maxYear) maxYear = y;
                    }
                }
                var start = Math.max(2018, maxYear+1);
                if(maxYear === 0){ start = 2018; }
                for(var y = start; y <= endYear; y++){
                    var txt = y + '年';
                    var opt = document.createElement('option');
                    opt.value = txt;
                    opt.textContent = txt;
                    select.appendChild(opt);
                }
            }
        }catch(e){console && console.error && console.error(e);}    
    }

    if(document.readyState === 'loading'){
        document.addEventListener('DOMContentLoaded', run);
    }else{
        run();
    }
})();
