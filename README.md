# todolist with redux
схему файлов Redux
![схема](image.png)

пример action
export const названия_action =()=> {return {type: 'названия_типа', payload: _перечесления что нужно например id _}}
пример reducer

const initialValue = {
  перечесения полей: 
};

const названия_функции =>(store = initialValue, action ){
  switch(action.type){
    case 'названия что выполняем по значению': 
    return возращфем сморя что нужно сделать 
  }
}

объяснение, что делают Provider, useSelector и useDispatch.
Provider это компонент который мы оборачиваем приложения чтобы работать со store 
useSelector - это обьект который мы можем взять значения из сторе
useDispatch - это функция благодаря которой мы можем посылать изменения 