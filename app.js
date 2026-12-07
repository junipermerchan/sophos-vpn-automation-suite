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
        hubGatewayTypeMirror: document.getElementById('hubGatewayTypeMirror'),
        listeningIf: document.getElementById('listeningIf'),
        destListeningIf: document.getElementById('destListeningIf'),
        wanLocalPublicIp: document.getElementById('wanLocalPublicIp'),
        wanLocalGw: document.getElementById('wanLocalGw'),
        wanRemoteIp: document.getElementById('wanRemoteIp'),
        ikeProfile: document.getElementById('ikeProfile'),
        localIdType: document.getElementById('localIdType'),
        remoteIdType: document.getElementById('remoteIdType'),
        dbName: document.getElementById('dbName'),
        dbPort: document.getElementById('dbPort')
    };

    // DOM Outputs (Origin + Destination)
    const outputs = {
        bannerOriginName: document.getElementById('bannerOriginName'),
        bannerDestName: document.getElementById('bannerDestName'),
        // Step 2: IP Hosts
        objOrigen: document.getElementById('outObjOrigen'),
        ipOrigenVal: document.getElementById('outIpOrigenVal'),
        objDestino: document.getElementById('outObjDestino'),
        ipDestinoVal: document.getElementById('outIpDestinoVal'),
        hubObjOrigen: document.getElementById('outHubObjOrigen'),
        hubIpOrigen: document.getElementById('outHubIpOrigen'),
        hubObjDestino: document.getElementById('outHubObjDestino'),
        hubIpDestino: document.getElementById('outHubIpDestino'),
        // Step 3: IPsec
        vpnName: document.getElementById('outVpnName'),
        gatewayType: document.getElementById('outGatewayType'),
        ikeProfile: document.getElementById('outIkeProfile'),
        listeningIf: document.getElementById('outListeningIf'),
        wanRemoteIp: document.getElementById('outWanRemoteIp'),
        localIdType: document.getElementById('outLocalIdType'),
        remoteIdType: document.getElementById('outRemoteIdType'),
        localIdVal: document.getElementById('outLocalIdVal'),
        remoteIdVal: document.getElementById('outRemoteIdVal'),
        pskKey: document.getElementById('outPskKey'),
        hubVpnName: document.getElementById('outHubVpnName'),
        hubGatewayType: document.getElementById('outHubGatewayType'),
        hubProfile: document.getElementById('outHubProfile'),
        destListeningIf: document.getElementById('outDestListeningIf'),
        hubRemoteGw: document.getElementById('outHubRemoteGw'),
        hubLocalId: document.getElementById('outHubLocalId'),
        hubRemoteId: document.getElementById('outHubRemoteId'),
        hubPskKey: document.getElementById('outHubPskKey'),
        // Step 4: XFRM
        xfrmName: document.getElementById('outXfrmName'),
        xfrmIpLoc: document.getElementById('outXfrmIpLoc'),
        hubXfrmName: document.getElementById('outHubXfrmName'),
        xfrmIpRem: document.getElementById('outXfrmIpRem'),
        // Step 5: Gateways
        gwObjName: document.getElementById('outGwObjName'),
        gwInterface: document.getElementById('outGwInterface'),
        vtiRemota: document.getElementById('outVtiRemota'),
        gwHealthCheck: document.getElementById('outGwHealthCheck'),
        hubGwObjName: document.getElementById('outHubGwObjName'),
        hubGwInterface: document.getElementById('outHubGwInterface'),
        hubVtiPeer: document.getElementById('outHubVtiPeer'),
        hubGwHealthCheck: document.getElementById('outHubGwHealthCheck'),
        // Step 6: Routing
        routeDest: document.getElementById('outRouteDest'),
        sdwanGw: document.getElementById('outSdwanGw'),
        hubRouteDest: document.getElementById('outHubRouteDest'),
        hubSdwanGw: document.getElementById('outHubSdwanGw'),
        hubSlaProfile: document.getElementById('outHubSlaProfile'),
        staticHubRoute: document.getElementById('outStaticHubRoute'),
        starlinkWanIf: document.getElementById('outStarlinkWanIf'),
        starlinkStaticRoute: document.getElementById('outStarlinkStaticRoute'),
        starlinkLookupIp: document.getElementById('outStarlinkLookupIp'),
        starlinkLookupGw: document.getElementById('outStarlinkLookupGw'),
        starlinkPingVti: document.getElementById('outStarlinkPingVti'),
        starlinkGwName: document.getElementById('outStarlinkGwName'),
        // Step 7: Firewall & Diagnostics
        ruleName: document.getElementById('outRuleName'),
        ruleSrc: document.getElementById('outRuleSrc'),
        ruleNameIn: document.getElementById('outRuleNameIn'),
        diagPingVti: document.getElementById('outDiagPingVti'),
        diagHubFilter: document.getElementById('outDiagHubFilter'),
        hubRuleIn: document.getElementById('outHubRuleIn'),
        hubRuleInFlow: document.getElementById('outHubRuleInFlow'),
        hubRuleOut: document.getElementById('outHubRuleOut'),
        hubDiagPingVti: document.getElementById('outHubDiagPingVti'),
        hubDiagFilter: document.getElementById('outHubDiagFilter'),
        // Troubleshooting Tab
        troubleshootHubBpf: document.getElementById('outTroubleshootHubBpf'),
        troubleshootOriginBpf: document.getElementById('outTroubleshootOriginBpf'),
        troubleshootVtiBpf: document.getElementById('outTroubleshootVtiBpf'),
        troubleshootDstBpf: document.getElementById('outTroubleshootDstBpf'),
        // Registry & Simulator
        regFilename: document.getElementById('regFilename'),
        regCodeDisplay: document.getElementById('regCodeDisplay'),
        simCmdText: document.getElementById('simCmdText')
    };

    // Callouts, Banners & Progress
    const vtiValidationBanner = document.getElementById('vtiValidationBanner');
    const scenarioHint = document.getElementById('scenarioHint');
    const nattCallout = document.getElementById('nattCallout');
    const multiwanCallout = document.getElementById('multiwanCallout');
    const starlinkStep3Callout = document.getElementById('starlinkStep3Callout');
    const starlinkBgpCallout = document.getElementById('starlinkBgpCallout');
    const progressLabel = document.getElementById('progressLabel');
    const progressFill = document.getElementById('progressFill');
    const btnResetProgress = document.getElementById('btnResetProgress');
    const stepCheckboxes = document.querySelectorAll('.step-checkbox');

    // Buttons & Elements
    const btnPresetStarlink = document.getElementById('btnPresetStarlink');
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

    // Validate /30 VTI pair
    function validateVtiPair(locIp, remIp) {
        if (!vtiValidationBanner) return;
        const loc = parseIpv4(locIp);
        const rem = parseIpv4(remIp);

        if (!loc || !rem) {
            vtiValidationBanner.className = 'validation-banner warning show';
            vtiValidationBanner.textContent = 'Ingresa IPs IPv4 válidas para el enlace /30 (ej. Origen 10.255.253.182 ↔ Destino 10.255.253.181).';
            return;
        }

        if (locIp.trim() === remIp.trim()) {
            vtiValidationBanner.className = 'validation-banner error show';
            vtiValidationBanner.textContent = '❌ CONFLICTO: Origen y Destino tienen la misma IP XFRM. El túnel levantará en verde pero el ping dará 100% pérdida.';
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
            vtiValidationBanner.textContent = '❌ Las IPs XFRM de Origen y Destino NO pertenecen a la misma subred /30.';
            return;
        }

        if (locMod === 1 && remMod === 2) {
            vtiValidationBanner.className = 'validation-banner warning show';
            vtiValidationBanner.textContent = '⚠️ Subred /30 válida, pero invertida respecto al estándar SNR (Destino/Hub = impar, Origen/Sede = par).';
            return;
        }

        vtiValidationBanner.className = 'validation-banner ok show';
        vtiValidationBanner.textContent = '✔ Par /30 válido y alineado al estándar SNR (Origen = IP par, Destino/Hub = IP impar).';
    }

    // Update Step Progress Bar
    function updateProgress() {
        const total = stepCheckboxes.length;
        let done = 0;
        stepCheckboxes.forEach(cb => {
            const stepEl = cb.closest('.sop-step');
            if (cb.checked) {
                done++;
                if (stepEl) stepEl.classList.add('step-completed');
            } else {
                if (stepEl) stepEl.classList.remove('step-completed');
            }
        });
        if (progressLabel) progressLabel.textContent = `${done} / ${total} pasos completados`;
        if (progressFill) progressFill.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    }

    stepCheckboxes.forEach(cb => cb.addEventListener('change', updateProgress));
    if (btnResetProgress) {
        btnResetProgress.addEventListener('click', () => {
            stepCheckboxes.forEach(cb => { cb.checked = false; });
            updateProgress();
            showToast('Progreso reiniciado');
        });
    }

    // Apply scenario presets when user switches WAN Scenario
    function handleScenarioChange() {
        const scenario = inputs.wanScenario ? inputs.wanScenario.value : 'direct';
        if (scenario === 'natt') {
            if (inputs.gatewayType) inputs.gatewayType.value = 'Initiate the connection';
            if (inputs.localIdType) inputs.localIdType.value = 'IP address';
            if (inputs.remoteIdType) inputs.remoteIdType.value = 'IP address';
            if (inputs.ikeProfile) inputs.ikeProfile.value = 'IKEv2';
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner warning show';
                scenarioHint.textContent = 'Modo NAT-T (UDP 4500): Origen inicia desde IP privada en WAN con IDs explícitos; Destino/Hub en Respond only con Remote Gateway = *.';
            }
        } else if (scenario === 'multiwan') {
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner warning show';
                scenarioHint.textContent = 'Modo Multi-WAN (Starlink/MPLS): Se genera ruta estática /32 hacia Destino/Hub por la WAN del túnel + Incoming LAN/LAG para SolarWinds.';
            }
        } else if (scenario === 'starlink_dual') {
            if (inputs.gatewayType) inputs.gatewayType.value = 'Initiate the connection';
            if (inputs.localIdType) inputs.localIdType.value = 'None';
            if (inputs.remoteIdType) inputs.remoteIdType.value = 'None';
            if (inputs.ikeProfile) inputs.ikeProfile.value = 'IKEv2';
            if (scenarioHint) {
                scenarioHint.className = 'validation-banner warning show';
                scenarioHint.textContent = 'Modo Starlink (BGP) + Otro ISP: Túneles IPsec sobre el otro servicio de Internet (IP pública) + rutas estáticas /32 obligatorias por cada Hub + reinicio de SA para evitar fuga de ESP por Starlink.';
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
        const vtiLoc = formatVal(inputs.vtiIpLocal.value, 'IP_VTI_ORIGEN');
        const vtiRem = formatVal(inputs.vtiIpRemota.value, 'IP_VTI_DESTINO');
        const pskVal = formatVal(inputs.pskKey.value, 'CLAVE_PSK_IKEV2');
        const dbNameVal = formatVal(inputs.dbName.value, 'BD_PRINCIPAL');
        const dbPortVal = formatVal(inputs.dbPort.value, '5432');

        const gwTypeVal = inputs.gatewayType ? inputs.gatewayType.value : 'Initiate the connection';
        const hubGwTypeVal = gwTypeVal === 'Respond only' ? 'Initiate the connection' : 'Respond only';
        if (inputs.hubGatewayTypeMirror) inputs.hubGatewayTypeMirror.value = hubGwTypeVal;

        const listIfVal = formatVal(inputs.listeningIf ? inputs.listeningIf.value : '', 'Port2 - WAN');
        const destListIfVal = formatVal(inputs.destListeningIf ? inputs.destListeningIf.value : '', 'PortF10 - WAN');
        const wanLocPubVal = formatVal(inputs.wanLocalPublicIp ? inputs.wanLocalPublicIp.value : '', 'IP_PUBLICA_ORIGEN');
        const wanLocGwVal = formatVal(inputs.wanLocalGw ? inputs.wanLocalGw.value : '', 'GW_WAN_ORIGEN');
        const wanRemVal = formatVal(inputs.wanRemoteIp ? inputs.wanRemoteIp.value : '', 'IP_PUBLICA_DESTINO');
        const profileVal = inputs.ikeProfile ? inputs.ikeProfile.value : 'IKEv2';
        const locIdTypeVal = inputs.localIdType ? inputs.localIdType.value : 'IP address';
        const remIdTypeVal = inputs.remoteIdType ? inputs.remoteIdType.value : 'IP address';

        const localIdDisplay = locIdTypeVal === 'None' ? '(Vacío)' : wanLocPubVal;
        const remoteIdDisplay = remIdTypeVal === 'None' ? '(Vacío)' : wanRemVal;
        const hubRemoteGwDisplay = scenario === 'natt' ? '*' : wanLocPubVal;

        // Validate /30 VTI pair
        validateVtiPair(inputs.vtiIpLocal.value, inputs.vtiIpRemota.value);

        // Toggle scenario callouts
        if (nattCallout) nattCallout.classList.toggle('hidden-block', scenario !== 'natt');
        if (multiwanCallout) multiwanCallout.classList.toggle('hidden-block', scenario !== 'multiwan');
        if (starlinkStep3Callout) starlinkStep3Callout.classList.toggle('hidden-block', scenario !== 'starlink_dual');
        if (starlinkBgpCallout) starlinkBgpCallout.classList.toggle('hidden-block', scenario !== 'starlink_dual');

        // Dynamic column labels
        if (outputs.bannerOriginName) outputs.bannerOriginName.textContent = srcName;
        if (outputs.bannerDestName) outputs.bannerDestName.textContent = dstName;
        document.querySelectorAll('.lbl-origin').forEach(el => { el.textContent = srcName; });
        document.querySelectorAll('.lbl-dest').forEach(el => { el.textContent = dstName; });

        // Step 2: IP Hosts (Origin & Dest)
        outputs.objOrigen.textContent = `HOST_${srcName}`;
        outputs.ipOrigenVal.textContent = srcIp;
        outputs.objDestino.textContent = `HOST_${dstName}`;
        outputs.ipDestinoVal.textContent = dstIp;
        outputs.hubObjOrigen.textContent = `HOST_${srcName}`;
        outputs.hubIpOrigen.textContent = srcIp;
        outputs.hubObjDestino.textContent = `HOST_${dstName}`;
        outputs.hubIpDestino.textContent = dstIp;

        // Step 3: IPsec (Origin & Dest)
        outputs.vpnName.textContent = dstName;
        outputs.gatewayType.textContent = gwTypeVal;
        outputs.ikeProfile.textContent = gwTypeVal === 'Respond only'
            ? `${profileVal} (restaurar si SFOS cambia a Head office)`
            : profileVal;
        outputs.listeningIf.textContent = listIfVal;
        outputs.wanRemoteIp.textContent = wanRemVal;
        outputs.localIdType.textContent = locIdTypeVal;
        outputs.remoteIdType.textContent = remIdTypeVal;
        outputs.localIdVal.textContent = localIdDisplay;
        outputs.remoteIdVal.textContent = remoteIdDisplay;
        outputs.pskKey.textContent = pskVal;

        outputs.hubVpnName.textContent = srcName;
        outputs.hubGatewayType.textContent = hubGwTypeVal;
        outputs.hubProfile.textContent = hubGwTypeVal === 'Respond only'
            ? `${profileVal} (restaurar si SFOS cambia a Head office)`
            : profileVal;
        outputs.destListeningIf.textContent = destListIfVal;
        outputs.hubRemoteGw.textContent = hubRemoteGwDisplay;
        outputs.hubLocalId.textContent = remoteIdDisplay;
        outputs.hubRemoteId.textContent = localIdDisplay;
        outputs.hubPskKey.textContent = pskVal;

        // Step 4: XFRM (Origin & Dest)
        outputs.xfrmName.textContent = `${dstName} (xfrm)`;
        outputs.xfrmIpLoc.textContent = `${vtiLoc} / 255.255.255.252 (/30)`;
        outputs.hubXfrmName.textContent = `${srcName} (xfrm)`;
        outputs.xfrmIpRem.textContent = `${vtiRem} / 255.255.255.252 (/30)`;

        // Step 5: Gateways (Origin & Dest)
        outputs.gwObjName.textContent = `GW_${dstName}`;
        outputs.gwInterface.textContent = `${dstName} - ${vtiLoc}`;
        outputs.vtiRemota.textContent = vtiRem;
        outputs.gwHealthCheck.textContent = `ON → PING ${vtiRem} (60s / 10s / 3)`;

        outputs.hubGwObjName.textContent = `GW_${srcName}`;
        outputs.hubGwInterface.textContent = `${srcName} - ${vtiRem}`;
        outputs.hubVtiPeer.textContent = vtiLoc;
        outputs.hubGwHealthCheck.textContent = `ON → PING ${vtiLoc} (60s / 10s / 3)`;

        // Step 6: Routing (Origin & Dest)
        outputs.routeDest.textContent = dstIp.includes('/') ? dstIp : `${dstIp} / 255.255.255.255 (/32)`;
        outputs.sdwanGw.textContent = `GW_${dstName} (${vtiRem})`;
        outputs.hubRouteDest.textContent = srcIp.includes('/') ? srcIp : `${srcIp} / 255.255.255.255 (/32)`;
        outputs.hubSdwanGw.textContent = `GW_${srcName} (${vtiLoc})`;
        outputs.hubSlaProfile.textContent = `SLA_${srcName} (First available)`;
        outputs.staticHubRoute.textContent = `${wanRemVal} / 255.255.255.255 (/32) → GW ${wanLocGwVal} (${listIfVal})`;
        if (outputs.starlinkWanIf) outputs.starlinkWanIf.textContent = listIfVal;
        if (outputs.starlinkStaticRoute) outputs.starlinkStaticRoute.textContent = `${wanRemVal} / 255.255.255.255 (/32) → GW ${wanLocGwVal} (${listIfVal}) · AD 1 · Metric 0`;
        if (outputs.starlinkLookupIp) outputs.starlinkLookupIp.textContent = wanRemVal;
        if (outputs.starlinkLookupGw) outputs.starlinkLookupGw.textContent = `${wanLocGwVal} (${listIfVal})`;
        if (outputs.starlinkPingVti) outputs.starlinkPingVti.textContent = vtiRem;
        if (outputs.starlinkGwName) outputs.starlinkGwName.textContent = `GW_${dstName}`;

        // Step 7: Firewall & Diagnostics (Origin & Dest)
        outputs.ruleName.textContent = `LAN_TO_${dstName}`;
        outputs.ruleSrc.textContent = `LAN (HOST_${srcName}) → VPN (HOST_${dstName})`;
        outputs.ruleNameIn.textContent = `${dstName}_TO_LAN`;
        outputs.diagPingVti.textContent = vtiRem;
        outputs.diagHubFilter.textContent = `host ${wanRemVal}`;

        outputs.hubRuleIn.textContent = `${srcName}_TO_DC`;
        outputs.hubRuleInFlow.textContent = `VPN (HOST_${srcName}) → LAN/DC (HOST_${dstName})`;
        outputs.hubRuleOut.textContent = `DC_TO_${srcName}`;
        outputs.hubDiagPingVti.textContent = vtiLoc;
        outputs.hubDiagFilter.textContent = `host ${wanLocPubVal}`;

        // Troubleshooting Tab dynamic BPF filters
        const cleanDstHost = dstIp.split('/')[0];
        outputs.troubleshootHubBpf.textContent = `host ${wanRemVal}`;
        outputs.troubleshootOriginBpf.textContent = `host ${wanLocPubVal}`;
        outputs.troubleshootVtiBpf.textContent = `host ${vtiRem}`;
        outputs.troubleshootDstBpf.textContent = `host ${cleanDstHost}`;

        // Registry File Output
        outputs.regFilename.textContent = `REG_${dstName}.reg`;
        const regContent = `Windows Registry Editor Version 5.00

[HKEY_LOCAL_MACHINE\\SOFTWARE\\WOW6432Node\\ASD S.A.\\Iris Documental ASD5\\Datos]
"Conex0"="Predeterminada"
"ConexCad0"="Provider=Microsoft.Jet.OLEDB.4.0;Data Source=C:\\\\Program Files (x86)\\\\ASD S.A.\\\\Iris Documental ASD Version\\\\Data\\\\IrisDoc5.mdb"
"Conex1"="CONEX_${dstName.toUpperCase()}"
"ConexCad1"="Driver={PostgreSQL UNICODE};Server=${cleanDstHost};Port=${dbPortVal};Database=${dbNameVal};Uid=postgres;Pwd=postgres;"
"Conexiones"="2"
"PreConex"="1"`;

        outputs.regCodeDisplay.textContent = regContent;

        // Simulator CMD Text
        outputs.simCmdText.textContent = `tracert ${cleanDstHost}`;
    }

    // Attach Event Listeners to Inputs
    ['input', 'keyup', 'change', 'paste'].forEach(evtType => {
        Object.values(inputs).forEach(input => {
            if (input && input !== inputs.wanScenario && input !== inputs.hubGatewayTypeMirror) {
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
                inputs.vtiIpRemota.value = `${loc[0]}.${loc[1]}.${loc[2]}.${loc[3] + 1}`;
            } else if (mod === 2) {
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

    // Auto-generate valid SNR /30 VTI IPs (Origen = even 4k+2, Destino/Hub = odd 4k+1)
    btnGenVti.addEventListener('click', () => {
        const thirdOctet = 200 + Math.floor(Math.random() * 54);
        const block = Math.floor(Math.random() * 62) * 4;
        inputs.vtiIpLocal.value = `10.255.${thirdOctet}.${block + 2}`;
        inputs.vtiIpRemota.value = `10.255.${thirdOctet}.${block + 1}`;
        updateOutputs();
        showToast('IPs /30 válidas generadas (Origen par / Destino impar)');
    });

    // Auto-generate secure IKEv2 PSK Key
    if (btnGenPsk) {
        btnGenPsk.addEventListener('click', () => {
            inputs.pskKey.value = generateSecurePSK(32);
            updateOutputs();
            showToast('Clave IKEv2 PSK segura generada');
        });
    }

    // Preset Starlink (BGP) + Otro ISP (Caso Puerto Carreño)
    if (btnPresetStarlink) {
        btnPresetStarlink.addEventListener('click', () => {
            inputs.wanScenario.value = 'starlink_dual';
            inputs.sedeOrigenNombre.value = 'SNR_PUERTO_CARRENO';
            inputs.sedeOrigenIp.value = '10.10.204.0/24';
            inputs.sedeDestinoNombre.value = 'CRA26';
            inputs.sedeDestinoIp.value = '10.33.100.19';
            inputs.vtiIpLocal.value = '10.255.248.198';
            inputs.vtiIpRemota.value = '10.255.248.197';
            inputs.listeningIf.value = 'Port2 - 201.219.121.230';
            inputs.destListeningIf.value = 'PortF10 - 149.78.164.5';
            inputs.wanLocalPublicIp.value = '201.219.121.230';
            inputs.wanLocalGw.value = '201.219.121.229';
            inputs.wanRemoteIp.value = '149.78.164.5';
            inputs.ikeProfile.value = 'IKEv2';
            inputs.dbName.value = 'BD_PRINCIPAL';
            inputs.dbPort.value = '5432';
            handleScenarioChange();
            showToast('Preset Starlink (BGP) + Otro ISP cargado');
        });
    }

    // Preset Hub SNR (NAT-T UDP 4500)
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
            inputs.destListeningIf.value = 'PortF10.243 - 149.78.164.133';
            inputs.wanLocalPublicIp.value = '190.61.57.12';
            inputs.wanLocalGw.value = '10.10.0.1';
            inputs.wanRemoteIp.value = '149.78.164.133';
            inputs.ikeProfile.value = 'IKEv2';
            inputs.dbName.value = 'BD_PRINCIPAL';
            inputs.dbPort.value = '5432';
            handleScenarioChange();
            showToast('Preset SNR (NAT-T UDP 4500) cargado');
        });
    }

    // Preset Bogotá
    btnPresetBogota.addEventListener('click', () => {
        inputs.wanScenario.value = 'direct';
        inputs.sedeOrigenNombre.value = 'BOGOTA_CENTRO';
        inputs.sedeOrigenIp.value = '10.2.0.223';
        inputs.sedeDestinoNombre.value = 'CRA26';
        inputs.sedeDestinoIp.value = '10.4.0.13';
        inputs.vtiIpLocal.value = '10.255.200.34';
        inputs.vtiIpRemota.value = '10.255.200.33';
        inputs.gatewayType.value = 'Initiate the connection';
        inputs.listeningIf.value = 'Port2 - WAN';
        inputs.destListeningIf.value = 'PortF10 - 149.78.164.5';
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
        const srcIp = (inputs.sedeOrigenIp.value.trim() || '10.10.107.1').split('/')[0];
        const dstIp = (inputs.sedeDestinoIp.value.trim() || '10.33.100.19').split('/')[0];
        const vtiRem = inputs.vtiIpRemota.value.trim() || '10.255.253.181';
        const srcName = inputs.sedeOrigenNombre.value.trim() || 'SNR_GIRARDOT';
        const dstName = inputs.sedeDestinoNombre.value.trim() || 'NEBULA';
        const dbPort = inputs.dbPort.value.trim() || '5432';

        btnRunSim.disabled = true;
        simStatus.textContent = 'Ejecutando traza...';

        terminalOutput.innerHTML = `<p class="term-line">C:\\Users\\Administrador&gt; <strong>tracert ${dstIp}</strong></p>
        <p class="term-line">Traza a ${dstIp} sobre caminos de 30 saltos como máximo.</p><br>`;

        const hops = [
            { num: 1, time: '<1 ms', ip: `${srcIp.split('.').slice(0, 3).join('.') || '10.10.107'}.1 (Gateway Sophos ${srcName})` },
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
    updateProgress();
    updateOutputs();
});
