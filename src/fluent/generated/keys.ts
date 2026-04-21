import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "63bb6d8059ae4c62baa49293af08a165"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "01fec4e0960e496c8e5d5ef391cea11b"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "e82e0fc63bcb41a584bf30ea70a5f0d5"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "6e286f1355104775ac6ceacb375d0673"
                        }
                    };
            }
        }
    }
}
