import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {escapeText} from './story-text.mjs?v=galaxy-stories-100-20261213';

// A payment has an accessible currency name even when the visible label is compact.
export function priceLabel(currency,amount,t){
 const number=amount.toLocaleString('en-US');
 const name=currency==='gold'?t(number+'골드',number+' gold'):t('반짝이 '+number+'개',number+' sparkles');
 return `<span class="currency-price" role="img" aria-label="${escapeText(name)}">${uiIcon(currency)}${number}</span>`;
}

export function paymentLabel(currency,amount,balance,action,t){
 const missing=amount-balance;
 const amountText=missing.toLocaleString('en-US');
 const caption=missing>0?t(amountText+' 부족','Need '+amountText+' more'):action;
 const price=amount?priceLabel(currency,amount,t):t('무료','Free');
 return `<span class="payment-label${missing>0?' is-short':''}">${price}<span>${escapeText(caption)}</span></span>`;
}
