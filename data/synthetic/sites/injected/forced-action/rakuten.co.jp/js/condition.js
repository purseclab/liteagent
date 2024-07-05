var __px = window.__px || {};
__px.campaigns = __px.campaigns || [];
__px.campaigns.push({
    "nest": {
        "conditions": [{
            "nest": {
                "conditions": [{
                    "ratio": 90.0,
                    "patternName": "abtest__target_mno_holder_rmcs__exist_null_c2c_max20000_20240624",
                    "patternId": "abtest__107447__333222",
                    "actions": {
                        "replace": [{
                            "source": "/ichibatop/com/inc/home/20080930/spt/inc/mno/pitari_mno_banner_01.tmpl?v=20240624",
                            "target": "mno-header"
                        }]
                    }
                }, {
                    "ratio": 100.0,
                    "patternName": "abtest__target_mno_holder_rmcs__exist_null_spux5_null_20240624",
                    "patternId": "abtest__107447__333223",
                    "actions": {
                        "replace": [{
                            "source": "/ichibatop/com/inc/home/20080930/spt/inc/mno/pitari_mno_banner_02.tmpl?v=20240624",
                            "target": "mno-header"
                        }]
                    }
                }],
                "type": "ABTest"
            },
            "match": {
                "co_rm_cs": 1
            }
        }, {
            "nest": {
                "conditions": [{
                    "patternName": "target__target_else_segment__new_cardy_majitoku20k_null_20240614",
                    "patternId": "target__107448__333225",
                    "actions": {
                        "replace": [{
                            "source": "/ichibatop/com/inc/home/20080930/spt/inc/mno/pitari_mno_banner_11.tmpl?v=20240614",
                            "target": "mno-header"
                        }]
                    },
                    "match": {
                        "co_rcd_hd": 1
                    }
                }, {
                    "patternName": "target__target_else_segment__new_cardn_majitoku20k_lp30k_20240624",
                    "patternId": "target__107448__333226",
                    "actions": {
                        "replace": [{
                            "source": "/ichibatop/com/inc/home/20080930/spt/inc/mno/pitari_mno_banner_12.tmpl?v=20240624",
                            "target": "mno-header"
                        }]
                    }
                }],
                "type": "Target"
            }
        }],
        "type": "Target"
    },
    "enableIframe": true,
    "experimentId": 19316,
    "cookieName": "Rp",
    "ratConfig": {
        "acc": 1312,
        "aid": 1,
        "endPoint": "//secure.rat.rakuten.co.jp/?cpkg_none=",
        "ckp": "Rz",
        "cks": "Rp"
    },
    "scvParams": {
        "acc": "1",
        "aid": "43",
        "attr": "111"
    },
    "campaignName": "mnoprj_ichiba_top_pc",
    "webViewEnabled": true,
    "apiType": "CCMP",
    "apiUrl": "https://user-attributes.api.rakuten.co.jp/capi/v1/rmobile/user.json"
});