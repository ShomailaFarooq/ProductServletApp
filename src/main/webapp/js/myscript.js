function getProductByCategory(){
	//step 1--- generate object
   var xhr=new XMLHttpRequest();
   //step 2  ---generate request
    let url="http://localhost:8080/ProductServletApp/getProductsByCategory?cid=2";
    clist=document.getElementById("categorylist");
	var cid=clist.options[clist.selectedIndex].value;
    xhr.open("GET","getProductsByCategory?cid="+cid,true);
	///step 3 configure the request
	xhr.onreadystatechange=function(){
		if(xhr.readyState===4 && xhr.status==200){
			var prodlist=xhr.responseText;
			displayData(prodlist);
		}
	}
	//step 4
	xhr.send();

}
 function displayData(prodList){
	var products = JSON.parse(prodList);
	var productTable = "<table><tr><th>ProductID</th><th>Name</th><th>Quantity</th><th>Price</th><th>Type</th><th>Mfg date</th><th>Cid</th></tr>";	
	for(product of products)
	{
		productTable += "<tr><td>"+product.pid+"</td>"+"<td>"+ product.pname+"</td>"+"<td>"+ product.qty+"</td>";
		productTable += "<td>" + product.price + "</td>" + "<td>"+ product.type + "</td>" + "<td>"+ product.mfg +"</td>" + "<td>"+ product.cid +"</td>";
	}
	productTable += "</table>";
	document.getElementById("mydiv").innerHTML += productTable;
  }
