import {smooth} from './util.js';

// A slot belongs to a person, not to a spot on the ground. The only person
// recycled to the tail is the one who has just paid for their own plate.
export function marketQueue(first,width,depthAt,hand){
  const columns=[];
  for(let col=first;col<first+width;col++){
    const depth=depthAt(col);
    const people=Array.from({length:depth},(_,row)=>({col,id:row,row,step:0,scale:1,catchAt:Infinity,paid:Infinity}));
    columns[col]={slots:people.slice(),people,head:0,reserved:0,sales:[]};
  }
  let next=0;
  function reserve(catchAt){
    const lane=columns[first+next];
    next=(next+1)%width;
    const person=lane.people[lane.reserved++];
    person.catchAt=catchAt;
    return {
      to:()=>hand(person.col,person.row),
      pay(t,p){
        person.paid=t;
        lane.sales.push({id:person.id,t,p});
      }
    };
  }
  function update(t){
    for(const lane of columns){
      if(!lane?.sales.length)continue;
      const depth=lane.people.length;
      // Let the notes lift first, then clear the customer inside the puff.
      while(t-lane.people[0].paid>=.067){
        const person=lane.people.shift();
        person.paid=person.catchAt=Infinity;
        person.id+=depth;
        lane.people.push(person);
        lane.reserved--;lane.head++;
      }
      for(const person of lane.people){
        let row=person.id-lane.head,step=0;
        for(const sale of lane.sales){
          // A small delay travels back through the line. In a rush successive
          // steps overlap without snapping everyone to a new grid position.
          if(sale.id>=lane.head)continue;
          const delay=.29+.016*(person.id-sale.id-1);
          const u=smooth((t-sale.t-delay)/.46);
          row+=1-u;
          step=Math.max(step,4*u*(1-u));
        }
        person.row=row;person.step=step;person.scale=smooth(depth-row);
      }
      while(lane.sales.length&&t-lane.sales[0].t>1.25)lane.sales.shift();
    }
  }
  return {columns,reserve,update};
}
