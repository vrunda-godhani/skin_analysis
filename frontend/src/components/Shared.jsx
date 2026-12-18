import React from 'react';import{ArrowUpRight,ChevronRight,Sparkles}from'lucide-react';import{Link}from'react-router-dom';
export function PageHead({eyebrow,title,desc,action,href}){return <div className="page-head"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action&&<Link className="btn primary" to={href}>{action}<ArrowUpRight size={16}/></Link>}</div>}
export function Card({children,className=''}){return <section className={'card '+className}>{children}</section>}
export function Tag({children,tone=''}){return <span className={'tag '+tone}>{children}</span>}
export function EmptyPhoto(){return <div className="face-placeholder"><div className="face-head"><span/><i/><b/></div><small>PHOTO PREVIEW</small></div>}
export function Tip({title,children}){return <div className="tip"><Sparkles size={18}/><div><b>{title}</b><p>{children}</p></div></div>}