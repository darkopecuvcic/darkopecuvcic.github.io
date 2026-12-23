// --------------------------------------------------------------------------------------
// poslovi
// --------------------------------------------------------------------------------------

broj_oglasa		=	4;

id_oglasa1		=	"d1182e8401c208eb0843498cab0218a3";
tekst_oglasa1	=	"Accountant";
id_oglasa2		=	"952ac6fc0a5b9c751d951301c65928e7";
tekst_oglasa2	=	"Poslovni tajnik/ca";
id_oglasa3		=	"7a91599f1db4ba0402d427ba25f47214";
tekst_oglasa3	=	"Osoba za analizu financijskog tržišta";
id_oglasa4		=	"9af96a61e97cb3f8d042254ad82f1b82";
tekst_oglasa4	=	"Šef raèunovodstva i financija";

// --------------------------------------------------------------------------------------
// varijable promjenjive prema zahtjevima druge strane
// --------------------------------------------------------------------------------------

w				=	"172";
burl			=	"http://www.mojaproba.avalon.hr/combo_glob/novilist_combo/background.gif";
bglava			=	"http://www.mojaproba.avalon.hr/combo_glob/novilist_combo/glava.gif";
lnk				=	"http://www.moj-posao.net/jseeker_ad_detailedview.php?entityId=";
visina_glave	=	"31";

// --------------------------------------------------------------------------------------
// mijenjati samo ako druga strana inzistira
// --------------------------------------------------------------------------------------

boja1			=	"#900";
boja2			=	"gray";

// --------------------------------------------------------------------------------------
// ne dirati ništa ispod
// --------------------------------------------------------------------------------------

document.write('<!--mojposao--><div style="width: 125px; text-align: center">');
document.write('<div style="text-align: left; background: url(' + burl + '); width: ' +  w + 'px; border-bottom: 1px solid ' + boja1 + ';">');
document.write('<a href="http://www.moj-posao.net" target="_blank">');
document.write('<img src="' + bglava + '" width="' + w + '" height="' + visina_glave + '" border="0"></a><br />');

document.write('<div style="padding-left: 14px; padding-right: 5px;">');

document.write('<img src="http://www.mojaproba.avalon.hr/combo_glob/novilist_combo/shim.gif" width="1" height="2" border="0"><br />');

for (i=1; i<= broj_oglasa; i++) {

	ido = eval("id_oglasa" + i);
	txo	= eval("tekst_oglasa" + i);

	document.write('<a style="color: ' + boja1 + '; font: 10px Verdana; font-weight: bold; text-decoration: none;" onmouseover="javascript:this.style.color=\'' + boja2 + '\';" onmouseout="javascript:this.style.color=\'' + boja1 + '\';" href="'+ lnk + ido + '&kind=referrer" target="_blank">' + txo + '</a><br />');

	document.write('<img src="http://www.mojaproba.avalon.hr/combo_glob/novilist_combo/shim.gif" width="1" height="7" border="0"><br />');
}

document.write('</div></div></div>');