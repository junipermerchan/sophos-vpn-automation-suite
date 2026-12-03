document.addEventListener('DOMContentLoaded', () => {
    // DOM Inputs
    const inputs = {
        wanScenario: document.getElementById('wanScenario'),
        sedeOrigenNombre: document.getElementById('sedeOrigenNombre'),
        sedeOrigenIp: document.getElementById('sedeOrigenIp'),
        sedeDestinoNombre: document.getElementById('sedeDestinoNombre'),
        sedeDestinoIp: document.getElementById('sedeDestinoIp'),
        vtiIpLocal: document.getElementById('vtiIpLocal'),
        vtiIpRemota: document.getElementById('vtiIpRemota'),
        pskKey: document.getElementById('pskKey'),
        gatewayType: document.getElementById('gatewayType'),
        listeningIf: document.getElementById('listeningIf'),
        wanLocalPublicIp: document.getElementById('wanLocalPublicIp'),
        wanLocalGw: document.getElementById('wanLocalGw'),
        wanRemoteIp: document.getElementById('wanRemoteIp'),
        ikeProfile: document.getElementById('ikeProfile'),
        localIdType: document.getElementById('localIdType'),
        remoteIdType: document.getElementById('remoteIdType'),
        dbName: document.getElementById('dbName'),
        dbPort: document.getElementById('dbPort')
    };

    // DOM Outputs
    const outputs = {
        objOrigen: document.getElementById('outObjOrigen'),
        ipOrigenVal: document.getElementById('outIpOrigenVal'),
        objDestino: document.getElementById('outObjDestino'),
        ipDestinoVal: document.getElementById('outIpDestinoVal'),
        vpnName: document.getElementById('outVpnName'),
        xfrmName: document.getElementById('outXfrmName'),
        xfrmVpnRef: document.getElementById('outXfrmVpnRef'),
        xfrmIpLoc: document.getElementById('outXfrmIpLoc'),
        xfrmIpRem: document.getElementById('outXfrmIpRem'),
        gatewayType: document.getElementById('outGatewayType'),
        listeningIf: document.getElementById('outListeningIf'),
        wanRemoteIp: document.getElementById('outWanRemoteIp'),
        ikeProfile: document.getElementById('outIkeProfile'),
        localIdType: document.getElementById('outLocalIdType'),
        remoteIdType: document.getElementById('outRemoteIdType'),
        localIdVal: document.getElementById('outLocalIdVal'),
        remoteIdVal: document.getElementById('outRemoteIdVal'),
        hubGatewayType: document.getElementById('outHubGatewayType'),
        hubProfile: document.getElementById('outHubProfile'),
        hubRemoteGw: document.getElementById('outHubRemoteGw'),
        hubLocalId: document.getElementById('outHubLocalId'),
        hubRemoteId: document.getElementById('outHubRemoteId'),
        objOrigenCard: document.getElementById('outObjOrigenCard'),
        gwObjName: document.getElementById('outGwObjName'),
        gwInterface: document.getElementById('outGwInterface'),
        gwHealthCheck: document.getElementById('outGwHealthCheck'),
        vtiRemota: document.getElementById('outVtiRemota'),
        pskKey: document.getElementById('outPskKey'),
        routeDest: document.getElementById('outRouteDest'),
        routeIf: document.getElementById('outRouteIf'),
        routeGw: document.getElementById('outRouteGw'),
        sdwanSrcDst: document.getElementById('outSdwanSrcDst'),
        sdwanGw: document.getElementById('outSdwanGw'),
        staticHubRoute: document.getElementById('outStaticHubRoute'),
        ruleName: document.getElementById('outRuleName'),
        ruleSrc: document.getElementById('outRuleSrc'),
        ruleNameIn: document.getElementById('outRuleNameIn'),
        ruleDstIn: document.getElementById('outRuleDstIn'),
        diagHubFilter: document.getElementById('outDiagHubFilter'),
        diagFilter: document.getElementById('outDiagFilter'),
        diagPingVti: document.getElementById('outDiagPingVti'),
        troubleshootHubBpf: document.getElementById('outTroubleshootHubBpf'),
        troubleshootVtiBpf: document.getElementById('outTroubleshootVtiBpf'),
        troubleshootDstBpf: document.getElementById('outTroubleshootDstBpf'),
        regFilename: document.getElementById('regFilename'),
        regCodeDisplay: document.getElementById('regCodeDisplay'),
        simCmdText: document.getElementById('simCmdText')
    };

    // Callouts & Banners
    const vtiValidationBanner = document.getElementById('vtiValidationBanner');
    const scenarioHint = document.getElementById('scenarioHint');
    const nattCallout = document.getElementById('nattCallout');
    const multiwanCallout = document.getElementById('multiwanCallout');

    // Buttons & Elements
    const btnPresetSnr = document.getElementById('btnPresetSnr');
    const btnPresetBogota = document.getElementById('btnPresetBogota');
    const btnReset = document.getElementById('btnReset');
    const btnGenVti = document.getElementById('btnGenVti');
    const btnGenPsk = document.getElementById('btnGenPsk');
    const btnCopyReg = document.getElementById('btnCopyReg');
    const btnDownloadReg = document.getElementById('btnDownloadReg');
    const btnRunSim = document.getElementById('btnRunSim');
    const toast = document.getElementById('toast');
    const terminalOutput = document.getElementById('terminalOutput');
    const simStatus = document.getElementById('simStatus');

    // Helper: Clean string for object names
    function cleanName(str, defaultVal) {
        const trimmed = str ? str.trim() : '';
        if (!trimmed) return defaultVal;
        return trimmed.replace(/[^a-zA-Z0-9_]/g, '_').toUpperCase();
    }

    // Helper: Format IP value
    function formatVal(val, placeholder) {
        const trimmed = val ? val.trim() : '';
        return trimmed ? trimmed : `<${placeholder}>`;
    }

    // Helper: Parse strict IPv4 address
    function parseIpv4(ip) {
        const parts = (ip || '').trim().split('.');
        if (parts.length !== 4) return null;
        const nums = parts.map(p => (/^\d+$/.test(p) ? parseInt(p, 10) : NaN));
        if (nums.some(n => isNaN(n) || n < 0 || n > 255)) return null;
        return nums;
    }

    // Validate /30 VTI pair (prevents Girardot duplicate IP & invalid network/broadcast IPs)
    function validateVtiPair(locIp, remIp) {
        if (!vtiValidationBanner) return;
        const loc = parseIpv4(locIp);
        const rem = parseIpv4(remIp);

        if (!loc || !rem) {
            vtiValidationBanner.className = 'validation-banner warning show';
            vtiValidationBanner.textContent = 'Ingresa IPs IPv4 válidas para el enlace /30 (ej. Sede 10.255.253.182 ↔ Hub 10.255.253.181).';
            return;
        }

        if (locIp.trim() === remIp.trim()) {
            vtiValidationBanner.className = 'validation-banner error show';
            vtiValidationBanner.textContent = '❌ CONFLICTO: Ambas interfaces XFRM tienen la misma IP. El túnel levantará en verde pero el ping dará 100% pérdida.';
            return;
        }

        const locMod = loc[3] % 4;
        const remMod = rem[3] % 4;

        if (locMod === 0 || locMod === 3 || remMod === 0 || remMod === 3) {
            vtiValidationBanner.className = 'validation-banner error show';
            vtiValidationBanner.textContent = '❌ IP inválida para máscara /30: el último octeto no puede ser red (múltiplo de 4) ni broadcast (4k+3).';
            return;
        }

        const sameSubnet =
            loc[0] === rem[0] &&
            loc[1] === rem[1] &&
            loc[2] === rem[2] &&
            Math.floor(loc[3] / 4) === Math.floor(rem[3] / 4);

        if (!sameSubnet) {
            vtiValidationBanner.className = 'validation-banner error show';
            vtiValidationBanner.textContent = '❌ Las IPs Local y Remota NO pertenecen a la misma subred /30.';
            return;
        }

        if (locMod === 1 && remMod === 2) {
            vtiValidationBanner.className = 'validation-banner warning show';
            vtiValidationBanner.textContent = '⚠️ Subred /30 válida, pero invertida respecto al estándar SNR (Hub = impar .1/.5/.29/.33/.181, Sede = par .2/.6/.30/.34/.182).';
            return;
        }

        vtiValidationBanner.className = 'validation-banner ok show';
        vtiValidationBanner.textContent = '✔ Par /30 válido y alineado al estándar SNR (Sede = IP par, Hub = IP impar).';
    }

    // Apply scenario presets cleanly when user switches WAN Scenario
    function handleScenarioChange() {
        const scenario = inputs.wanScenario ? inputs.wanScenario.value : 'direct';
        if (scenario === 'natt') {
            if (inputs.gatewayType) inputs.gatewayType.value = 'Initiate the connection';
            if (inputs.localIdType) inputs.localIdType.value = 'IP address';
            if (inputs.remoteIdType) inputs.remoteIdType.value = 'IP address';
            if (inputs.ikeProfile) inputs.ikeProfile.value = 'IKEv2';
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner warning show';
                scenarioHint.textContent = 'Modo NAT-T (UDP 4500): Sede inicia desde IP privada en WAN con IDs explícitos; Hub en Respond only con Remote Gateway = *.';
            }
        } else if (scenario === 'multiwan') {
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner warning show';
                scenarioHint.textContent = 'Modo Multi-WAN (Starlink/MPLS): Se genera ruta estática /32 hacia el Hub por la WAN del túnel + Incoming LAN/LAG para SolarWinds.';
            }
        } else {
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner ok show';
                scenarioHint.textContent = 'Modo directo: un extremo en Initiate y el otro en Respond only (manteniendo perfil IKEv2 en ambos).';
            }
        }
        updateOutputs();
    }

    // Main Update Function
    function updateOutputs() {
        const scenario = inputs.wanScenario ? inputs.wanScenario.value : 'direct';
        const srcName = cleanName(inputs.sedeOrigenNombre.value, 'SEDE_ORIGEN');
        const srcIp = formatVal(inputs.sedeOrigenIp.value, 'IP_ORIGEN');
        const dstName = cleanName(inputs.sedeDestinoNombre.value, 'SEDE_DESTINO');
        const dstIp = formatVal(inputs.sedeDestinoIp.value, 'IP_DESTINO');
        const vpnName = `FROM_${srcName}_TO_${dstName}`;
        const vtiLoc = formatVal(inputs.vtiIpLocal.value, 'IP_VTI_LOCAL');
        const vtiRem = formatVal(inputs.vtiIpRemota.value, 'IP_VTI_REMOTA');
        const pskVal = formatVal(inputs.pskKey.value, 'CLAVE_PSK_IKEV2');
        const dbNameVal = formatVal(inputs.dbName.value, 'BD_PRINCIPAL');
        const dbPortVal = formatVal(inputs.dbPort.value, '5432');

        const gwTypeVal = inputs.gatewayType ? inputs.gatewayType.value : 'Initiate the connection';
        const hubGwTypeVal = gwTypeVal === 'Respond only' ? 'Initiate the connection' : 'Respond only';
        const listIfVal = formatVal(inputs.listeningIf ? inputs.listeningIf.value : '', 'Port2 - WAN');
        const wanLocPubVal = formatVal(inputs.wanLocalPublicIp ? inputs.wanLocalPublicIp.value : '', 'IP_PUBLICA_LOCAL');
        const wanLocGwVal = formatVal(inputs.wanLocalGw ? inputs.wanLocalGw.value : '', 'GW_WAN_LOCAL');
        const wanRemVal = formatVal(inputs.wanRemoteIp ? inputs.wanRemoteIp.value : '', 'IP_PUBLICA_HUB');
        const profileVal = inputs.ikeProfile ? inputs.ikeProfile.value : 'IKEv2';
        const locIdTypeVal = inputs.localIdType ? inputs.localIdType.value : 'IP address';
        const remIdTypeVal = inputs.remoteIdType ? inputs.remoteIdType.value : 'IP address';

        const localIdDisplay = locIdTypeVal === 'None' ? '(Vacío)' : wanLocPubVal;
        const remoteIdDisplay = remIdTypeVal === 'None' ? '(Vacío)' : wanRemVal;
        const hubRemoteGwDisplay = scenario === 'natt' ? '*' : wanLocPubVal;

        // Validate /30 VTI pair
        validateVtiPair(inputs.vtiIpLocal.value, inputs.vtiIpRemota.value);

        // Toggle scenario callouts
        if (nattCallout) {
            nattCallout.classList.toggle('hidden-block', scenario !== 'natt');
        }
        if (multiwanCallout) {
            multiwanCallout.classList.toggle('hidden-block', scenario !== 'multiwan');
        }

        // 1. SOP Outputs
        outputs.objOrigen.textContent = `HOST_${srcName}`;
        outputs.ipOrigenVal.textContent = srcIp;
        outputs.objDestino.textContent = `HOST_${dstName}`;
        outputs.ipDestinoVal.textContent = dstIp;

        outputs.vpnName.textContent = vpnName;
        if (outputs.xfrmName) outputs.xfrmName.textContent = `xfrm_${vpnName}`;
        if (outputs.xfrmVpnRef) outputs.xfrmVpnRef.textContent = `VPN / ${vpnName}`;
        if (outputs.xfrmIpLoc) outputs.xfrmIpLoc.textContent = `${vtiLoc} / 255.255.255.252 (/30)`;
        if (outputs.xfrmIpRem) outputs.xfrmIpRem.textContent = `${vtiRem} / 255.255.255.252 (/30)`;

        if (outputs.gatewayType) outputs.gatewayType.textContent = gwTypeVal;
        if (outputs.listeningIf) outputs.listeningIf.textContent = listIfVal;
        if (outputs.wanRemoteIp) outputs.wanRemoteIp.textContent = wanRemVal;
        if (outputs.ikeProfile) outputs.ikeProfile.textContent = profileVal;
        if (outputs.localIdType) outputs.localIdType.textContent = locIdTypeVal;
        if (outputs.remoteIdType) outputs.remoteIdType.textContent = remIdTypeVal;
        if (outputs.localIdVal) outputs.localIdVal.textContent = localIdDisplay;
        if (outputs.remoteIdVal) outputs.remoteIdVal.textContent = remoteIdDisplay;

        if (outputs.hubGatewayType) outputs.hubGatewayType.textContent = hubGwTypeVal;
        if (outputs.hubProfile) {
            outputs.hubProfile.textContent = hubGwTypeVal === 'Respond only'
                ? `${profileVal} (restaurar si SFOS cambia a Head office)`
                : profileVal;
        }
        if (outputs.hubRemoteGw) outputs.hubRemoteGw.textContent = hubRemoteGwDisplay;
        if (outputs.hubLocalId) outputs.hubLocalId.textContent = remoteIdDisplay;
        if (outputs.hubRemoteId) outputs.hubRemoteId.textContent = localIdDisplay;
        if (outputs.objOrigenCard) outputs.objOrigenCard.textContent = `HOST_${srcName} → HOST_${dstName}`;

        if (outputs.gwObjName) outputs.gwObjName.textContent = `GW_${dstName}`;
        if (outputs.gwInterface) outputs.gwInterface.textContent = `xfrm_${vpnName} - ${vtiLoc}`;
        if (outputs.gwHealthCheck) outputs.gwHealthCheck.textContent = `ON → PING ${vtiRem} (Interval: 60s, Timeout: 10s, Retries: 3)`;
        if (outputs.vtiRemota) outputs.vtiRemota.textContent = vtiRem;
        if (outputs.pskKey) outputs.pskKey.textContent = pskVal;

        outputs.routeDest.textContent = dstIp.includes('/') ? dstIp : `${dstIp} / 255.255.255.255 (/32)`;
        outputs.routeIf.textContent = `xfrm_${vpnName}`;
        outputs.routeGw.textContent = vtiRem;

        if (outputs.sdwanSrcDst) outputs.sdwanSrcDst.textContent = `${srcIp} → ${dstIp}`;
        if (outputs.sdwanGw) outputs.sdwanGw.textContent = `GW_${dstName} (${vtiRem})`;
        if (outputs.staticHubRoute) {
            outputs.staticHubRoute.textContent = `${wanRemVal} / 255.255.255.255 (/32) → GW ${wanLocGwVal} (${listIfVal})`;
        }

        outputs.ruleName.textContent = `RULE_${srcName}_TO_${dstName}`;
        outputs.ruleSrc.textContent = `LAN (HOST_${srcName}) -> VPN (HOST_${dstName})`;
        if (outputs.ruleNameIn) outputs.ruleNameIn.textContent = `RULE_${dstName}_TO_${srcName}`;
        if (outputs.ruleDstIn) outputs.ruleDstIn.textContent = `VPN (HOST_${dstName}) -> LAN (HOST_${srcName})`;

        if (outputs.diagHubFilter) outputs.diagHubFilter.textContent = `host ${wanRemVal}`;
        if (outputs.diagFilter) outputs.diagFilter.textContent = `host ${dstIp.split('/')[0]}`;
        if (outputs.diagPingVti) outputs.diagPingVti.textContent = `${vtiRem} (esperado: 0% packet loss)`;

        // Troubleshooting tab dynamic BPF filters
        if (outputs.troubleshootHubBpf) outputs.troubleshootHubBpf.textContent = `host ${wanRemVal}`;
        if (outputs.troubleshootVtiBpf) outputs.troubleshootVtiBpf.textContent = `host ${vtiRem}`;
        if (outputs.troubleshootDstBpf) outputs.troubleshootDstBpf.textContent = `host ${dstIp.split('/')[0]}`;

        // 2. REG File Output
        outputs.regFilename.textContent = `REG_${dstName}.reg`;
        const cleanDstHost = dstIp.split('/')[0];
        const regContent = `Windows Registry Editor Version 5.00

[HKEY_LOCAL_MACHINE\\SOFTWARE\\WOW6432Node\\ASD S.A.\\Iris Documental ASD5\\Datos]
"Conex0"="Predeterminada"
"ConexCad0"="Provider=Microsoft.Jet.OLEDB.4.0;Data Source=C:\\\\Program Files (x86)\\\\ASD S.A.\\\\Iris Documental ASD Version\\\\Data\\\\IrisDoc5.mdb"
"Conex1"="CONEX_${dstName.toUpperCase()}"
"ConexCad1"="Driver={PostgreSQL UNICODE};Server=${cleanDstHost};Port=${dbPortVal};Database=${dbNameVal};Uid=postgres;Pwd=postgres;"
"Conexiones"="2"
"PreConex"="1"`;

        outputs.regCodeDisplay.textContent = regContent;

        // 3. Simulator CMD Text
        outputs.simCmdText.textContent = `tracert ${cleanDstHost}`;
    }

    // Attach Event Listeners to Inputs
    ['input', 'keyup', 'change', 'paste'].forEach(evtType => {
        Object.values(inputs).forEach(input => {
            if (input && input !== inputs.wanScenario) {
                input.addEventListener(evtType, updateOutputs);
            }
        });
    });

    if (inputs.wanScenario) {
        inputs.wanScenario.addEventListener('change', handleScenarioChange);
    }

    // Auto calculate valid /30 remote VTI IP when local VTI IP is typed (strict mod 4 math)
    inputs.vtiIpLocal.addEventListener('input', () => {
        const loc = parseIpv4(inputs.vtiIpLocal.value);
        if (loc) {
            const mod = loc[3] % 4;
            if (mod === 1) {
                // 1st usable (.1, .5, .29, .33, .181) -> peer is +1
                inputs.vtiIpRemota.value = `${loc[0]}.${loc[1]}.${loc[2]}.${loc[3] + 1}`;
            } else if (mod === 2) {
                // 2nd usable (.2, .6, .30, .34, .182) -> peer is -1
                inputs.vtiIpRemota.value = `${loc[0]}.${loc[1]}.${loc[2]}.${loc[3] - 1}`;
            }
            updateOutputs();
        }
    });

    // Helper: Show Toast
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 2500);
    }

    // Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetTab = document.getElementById(btn.dataset.tab);
            if (targetTab) targetTab.classList.add('active');
        });
    });

    // Helper: Cryptographically Secure PSK Generator
    function generateSecurePSK(length = 32) {
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=';
        let result = '';
        const randomValues = new Uint32Array(length);
        window.crypto.getRandomValues(randomValues);
        for (let i = 0; i < length; i++) {
            result += charset[randomValues[i] % charset.length];
        }
        return result;
    }

    // Auto-generate valid SNR /30 VTI IPs (Hub = odd 4k+1, Sede = even 4k+2)
    btnGenVti.addEventListener('click', () => {
        const thirdOctet = 200 + Math.floor(Math.random() * 54); // 200..253
        const block = Math.floor(Math.random() * 62) * 4; // 0..244 step 4
        inputs.vtiIpLocal.value = `10.255.${thirdOctet}.${block + 2}`;   // Sede (par)
        inputs.vtiIpRemota.value = `10.255.${thirdOctet}.${block + 1}`;  // Hub (impar)
        updateOutputs();
        showToast('IPs /30 válidas generadas (Sede par / Hub impar)');
    });

    // Auto-generate secure IKEv2 PSK Key
    if (btnGenPsk) {
        btnGenPsk.addEventListener('click', () => {
            inputs.pskKey.value = generateSecurePSK(32);
            updateOutputs();
            showToast('Clave IKEv2 PSK segura generada');
        });
    }

    // Preset Hub SNR (CRA26 / NEBULA with NAT-T)
    if (btnPresetSnr) {
        btnPresetSnr.addEventListener('click', () => {
            inputs.wanScenario.value = 'natt';
            inputs.sedeOrigenNombre.value = 'SNR_GIRARDOT';
            inputs.sedeOrigenIp.value = '10.10.107.0/24';
            inputs.sedeDestinoNombre.value = 'NEBULA';
            inputs.sedeDestinoIp.value = '10.33.100.19';
            inputs.vtiIpLocal.value = '10.255.253.182';
            inputs.vtiIpRemota.value = '10.255.253.181';
            inputs.listeningIf.value = 'Port2 - 10.10.0.12';
            inputs.wanLocalPublicIp.value = '190.61.57.12';
            inputs.wanLocalGw.value = '10.10.0.1';
            inputs.wanRemoteIp.value = '149.78.164.133';
            inputs.ikeProfile.value = 'IKEv2';
            inputs.dbName.value = 'BD_PRINCIPAL';
            inputs.dbPort.value = '5432';
            handleScenarioChange();
            showToast('Preset Hub SNR (NAT-T UDP 4500) cargado');
        });
    }

    // Preset Bogotá
    btnPresetBogota.addEventListener('click', () => {
        inputs.wanScenario.value = 'direct';
        inputs.sedeOrigenNombre.value = 'BOGOTA_CENTRO';
        inputs.sedeOrigenIp.value = '10.2.0.223';
        inputs.sedeDestinoNombre.value = 'BOGOTA_NORTE';
        inputs.sedeDestinoIp.value = '10.4.0.13';
        inputs.vtiIpLocal.value = '10.255.200.34';
        inputs.vtiIpRemota.value = '10.255.200.33';
        inputs.gatewayType.value = 'Initiate the connection';
        inputs.listeningIf.value = 'Port2 - WAN';
        inputs.wanLocalPublicIp.value = '190.61.57.12';
        inputs.wanLocalGw.value = '190.61.57.1';
        inputs.wanRemoteIp.value = '149.78.164.5';
        inputs.ikeProfile.value = 'IKEv2';
        inputs.dbName.value = 'BD_PRINCIPAL';
        inputs.dbPort.value = '5432';
        handleScenarioChange();
        showToast('Ejemplo Bogotá cargado');
    });

    // Reset Form
    btnReset.addEventListener('click', () => {
        inputs.sedeOrigenNombre.value = '';
        inputs.sedeOrigenIp.value = '';
        inputs.sedeDestinoNombre.value = '';
        inputs.sedeDestinoIp.value = '';
        inputs.vtiIpLocal.value = '';
        inputs.vtiIpRemota.value = '';
        inputs.wanLocalPublicIp.value = '';
        inputs.wanLocalGw.value = '';
        inputs.wanRemoteIp.value = '';
        inputs.dbName.value = '';
        inputs.dbPort.value = '';
        updateOutputs();
        showToast('Formulario limpiado');
    });

    // Copy to Clipboard buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.copyTarget;
            const element = document.getElementById(targetId);
            if (element) {
                navigator.clipboard.writeText(element.textContent.trim());
                showToast(`Copiado: "${element.textContent.trim()}"`);
            }
        });
    });

    // Copy REG File
    btnCopyReg.addEventListener('click', () => {
        navigator.clipboard.writeText(outputs.regCodeDisplay.textContent);
        showToast('Registro copiado al portapapeles');
    });

    // Download REG File
    btnDownloadReg.addEventListener('click', () => {
        const filename = outputs.regFilename.textContent;
        const text = outputs.regCodeDisplay.textContent;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast(`Descargando ${filename}`);
    });

    // Run Tracert Simulator Animation
    btnRunSim.addEventListener('click', () => {
        const srcIp = (inputs.sedeOrigenIp.value.trim() || '10.2.0.223').split('/')[0];
        const dstIp = (inputs.sedeDestinoIp.value.trim() || '10.4.0.13').split('/')[0];
        const vtiRem = inputs.vtiIpRemota.value.trim() || '10.255.200.33';
        const srcName = inputs.sedeOrigenNombre.value.trim() || 'Bogota_Centro';
        const dstName = inputs.sedeDestinoNombre.value.trim() || 'Bogota_Norte';
        const dbPort = inputs.dbPort.value.trim() || '5432';

        btnRunSim.disabled = true;
        simStatus.textContent = 'Ejecutando traza...';

        terminalOutput.innerHTML = `<p class="term-line">C:\\Users\\Administrador&gt; <strong>tracert ${dstIp}</strong></p>
        <p class="term-line">Traza a ${dstIp} sobre caminos de 30 saltos como máximo.</p><br>`;

        const hops = [
            { num: 1, time: '<1 ms', ip: `${srcIp.split('.').slice(0, 3).join('.') || '10.2.0'}.1 (Gateway Sophos ${srcName})` },
            { num: 2, time: '14 ms', ip: `${vtiRem} (Interfaz Túnel /30 XFRM -> ${dstName})` },
            { num: 3, time: '15 ms', ip: `${dstIp} (Servidor Destino / BD Iris Documental)` }
        ];

        let index = 0;
        const interval = setInterval(() => {
            if (index < hops.length) {
                const hop = hops[index];
                const line = document.createElement('p');
                line.className = 'term-line';
                line.innerHTML = `  ${hop.num}   ${hop.time}   ${hop.time}   ${hop.time}   <strong>${hop.ip}</strong>`;
                terminalOutput.appendChild(line);
                index++;
            } else {
                clearInterval(interval);
                const doneLine = document.createElement('p');
                doneLine.className = 'term-line term-success';
                doneLine.innerHTML = `<br>Traza completa. Conexión de red verificada hacia ${dstName} (${dstIp}).<br>Conexión Puerto ${dbPort}: [OK]`;
                terminalOutput.appendChild(doneLine);

                simStatus.textContent = '✔ Traza Exitosa';
                btnRunSim.disabled = false;
            }
        }, 600);
    });

    // Initial update
    updateOutputs();
});
