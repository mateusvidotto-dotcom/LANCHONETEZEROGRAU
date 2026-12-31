// Regras de agenda. A janela 11h–14h aplica-se somente ao delivery.
(() => {
 function invalid(field,message){return {valid:false,field,message};}
 function validateRequestSchedule(o={}){
  const {date,time,mode,hasSaturdayOnly=false,now=new Date(),deliveryStart='11:00',deliveryEnd='14:00'}=o;
  const m=typeof date==='string'?date.match(/^(\d{4})-(\d{2})-(\d{2})$/):null;
  if(!m)return invalid('desiredDate','Informe uma data válida.');
  const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]),dt=new Date(y,mo-1,d);
  if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return invalid('desiredDate','A data informada não existe. Confira o dia e o mês.');
  if(typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return invalid('desiredTime','Informe um horário válido.');
  if(dt.getDay()===0)return invalid('desiredDate','Domingo está fechado. Escolha outro dia.');
  if(hasSaturdayOnly&&dt.getDay()!==6)return invalid('desiredDate','A feijoada do cardápio é exclusiva de sábado. Escolha um sábado para continuar.');
  const [h,min]=time.split(':').map(Number),requested=new Date(y,mo-1,d,h,min,0,0);
  if(requested.getTime()<=now.getTime())return invalid('desiredTime','Escolha um horário futuro. Para hoje, informe um horário que ainda não passou.');
  if(mode==='delivery'&&(time<deliveryStart||time>deliveryEnd))return invalid('desiredTime','O período de delivery é das '+deliveryStart+' às '+deliveryEnd+'. Escolha um horário dentro desse intervalo.');
  return {valid:true,field:null,message:''};
 }
 window.ZERO_GRAU_AVAILABILITY=Object.freeze({validateRequestSchedule});
})();
