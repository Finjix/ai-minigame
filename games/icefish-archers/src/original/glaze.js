/** A narrow line of blue steel at each contact and a warmer cut at the cleft.
 * Local coordinates belong to the instanced Blender portion.
 */
export const enamel=/*glsl*/`
    if(vMotion.z>.5){
        float mark=vMotion.x;
        float wall=step(.799,paint.y);
        float sideX=.746*1.603*local.x-.665*2.014*local.z;
        float outside= vMotion.z<1.5 ? 1.-smoothstep(-1.,-.44,sideX) :
                       vMotion.z>2.5 ? smoothstep(.57,1.06,sideX) : 0.;
        float base=1.-step(-.5,vItem.y);
        float crown=step(.5,vItem.y);
        if(wall>.5){
            float adjust=smoothstep(.135,.71,sideX)*.013;
            float rim=smoothstep(.369+adjust,.447+adjust,abs(local.y));
            float cleft=step(.54,paint.x);
            if(local.x<0. && local.x>-.14)cleft=max(cleft,(1.-smoothstep(.439,.472,local.z-.045*max(0.,-local.y-.10)))*step(.20,local.z));
            float border=1.-smoothstep(0.,.04,abs(local.z-.465));
            float shade=smoothstep(-.09,.98,sideX);
            float bevel=smoothstep(.35,.92,sideX);
            float outer=1.-smoothstep(-.84,-.35,sideX);
            vec3 skin=mix(vec3(.649,.785,.893),vec3(.524,.725,.855),shade);
            skin-=smoothstep(.42,1.02,sideX)*vec3(.104,.143,.120);
            skin-=outer*vec3(.014,.024,.043);
            skin+=vec3(.016,.018,.020)*sin(5.84*local.y+1.16);
            skin+=vec3(.074,.058,.047)*smoothstep(.145,.39,local.y);
            vec3 deep=mix(vec3(.58,.167,.187),vec3(.37,.073,.108),smoothstep(-.707,-.515,sideX));
            deep+=.76*smoothstep(.06,.41,local.y)*vec3(.20,.13,.068);
            deep+=(1.-smoothstep(-.42,-.203,local.y))*vec3(.31,.25,.16);
            vec3 steel=mix(skin,deep,cleft);
            steel+=border*vec3(.039,.018,.019);
            vec3 rimDye=mix(vec3(.017,.058,.146),vec3(.097,.029,.069),cleft);
            float below=base*(1.-smoothstep(-.51,.18,local.y));
            float gap=cleft*(1.-smoothstep(-.746,-.59,sideX));
            col=mix(steel,rimDye,rim*(1.-.81*below)*(1.-.19*gap));
            col=mix(col,vec3(.624,.51,.52),below*.66);
            float pulse=max(outside*.547,base*(.15+.38*(1.-smoothstep(-.45,.56,local.y))));
            col=mix(col,vec3(1.,.012,.099),mark*pulse*(1.-rim*.56));
            col.r+=mark*outside*(.129-.054*cleft);
        }else{
            float flesh=smoothstep(.26,.6,col.r-col.b);
            col+=mix(vec3(-.016,-.042,-.037),vec3(-.106,.003,.063),flesh);
            col=mix(col,vec3(1.,.07,.15),.174*mark*outside*crown);
            if(crown<.5)col=vec3(.017,.058,.146);
        }
    }
`
export const rackEdge=/*glsl*/`
    if(vMotion.z>.5){
        col=vec3(.018,.026,.078);
        float sideX=.746*1.603*local.x-.665*2.014*local.z;
        float outside=vMotion.z<1.5 ? 1.-smoothstep(-1.,-.44,sideX) :
                      vMotion.z>2.5 ? smoothstep(.57,1.06,sideX) : 0.;
        col+=vMotion.x*outside*vec3(.192,.009,.034);
    }
`
export const rackInk=/*glsl*/`
    if(motion.z>.5){
        offset.xy*=vec2(2.29,1.0);
    }
`
export const rackShape=/*glsl*/`
    if(motion.z>.5){
        // Carve the fork and the slight dip on each shoulder of the outer wall.
        float d=.0;
        if(p.x<.0 && p.z>.12){
            d=-.84+.36*smoothstep(-.167,-.135,p.x);
            d+=.83*smoothstep(-.135,-.112,p.x);
            d+=1.66*(1.-smoothstep(.428,.467,p.z));
            d+=1.58*(1.-smoothstep(.395,.431,p.z));
            d*=smoothstep(.23,.36,p.z);
            if(p.x<-.18)d=-.83*smoothstep(.33,.46,p.z);
        } else if(p.x>.0) {
            float lobe=smoothstep(.07,.22,p.x)*(1.-smoothstep(.255,.328,p.x));
            d=-.625*lobe+.13*smoothstep(.25,.38,p.x)+.21*smoothstep(.275,.314,p.x)*(1.-smoothstep(.321,.354,p.x));
            d-=.75*smoothstep(-.295,-.132,-p.z)*smoothstep(.19,.39,p.x);
            d-=.40*smoothstep(.006,.168,-p.z)*smoothstep(.23,.386,p.x);
        }
        p.y-=d*.064;
    }
`
