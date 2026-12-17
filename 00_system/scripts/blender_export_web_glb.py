"""
慶桜学院HP向け Blender → Web最適化 GLB 書き出しスクリプト

【使い方】
1. Blender で対象モデルを開き、Web に書き出したいオブジェクトのみを選択する。
2. Blender の Scripting タブでこのファイルを開き、OUTPUT_FILENAME を必要に応じて変更して実行する。
3. 書き出し先はセキュリティガードレールに従い `/Users/k.o/慶桜学院HP作成/web/public/models/` に限定される。

【安全設計】
- 外部ネットワーク通信は一切行わない。
- 元の `.blend` ファイルは上書き保存しない。
- Draco 圧縮・WebP テクスチャを有効化し、書き出し後にサイズ上限（1.5MB 目安 / 2.5MB 上限）を自動判定する。
"""

import os
import sys
import bpy

# 書き出し先ディレクトリ（ガードレールで許可された固定パス）
ALLOWED_EXPORT_DIR = "/Users/k.o/慶桜学院HP作成/web/public/models"
OUTPUT_FILENAME = "keio-hero.glb"

# 品質基準（blender-gltf-pipeline/SKILL.md 準拠）
TARGET_SIZE_MB = 1.5
MAX_SIZE_MB = 2.5
MAX_TRIANGLES = 40000


def count_selected_triangles() -> int:
    depsgraph = bpy.context.evaluated_depsgraph_get()
    total_tris = 0
    for obj in bpy.context.selected_objects:
        if obj.type != "MESH":
            continue
        eval_obj = obj.evaluated_get(depsgraph)
        mesh = eval_obj.to_mesh()
        mesh.calc_loop_triangles()
        total_tris += len(mesh.loop_triangles)
        eval_obj.to_mesh_clear()
    return total_tris


def export_web_glb() -> None:
    if not bpy.context.selected_objects:
        print("[ERROR] 書き出すオブジェクトを選択してから実行してください。")
        sys.exit(1)

    os.makedirs(ALLOWED_EXPORT_DIR, exist_ok=True)
    safe_name = os.path.basename(OUTPUT_FILENAME)
    if not safe_name.endswith(".glb"):
        safe_name += ".glb"
    output_path = os.path.join(ALLOWED_EXPORT_DIR, safe_name)

    tris = count_selected_triangles()
    print(f"[INFO] 選択メッシュの三角形数: {tris:,} tris")
    if tris > MAX_TRIANGLES:
        print(
            f"[WARN] 三角形数が推奨上限（{MAX_TRIANGLES:,}）を超えています。"
            "Decimate モディファイア等での軽量化を検討してください。"
        )

    bpy.ops.export_scene.gltf(
        filepath=output_path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_image_format="WEBP",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_animations=True,
        export_cameras=False,
        export_lights=False,
    )

    size_mb = os.path.getsize(output_path) / (1024 * 1024)
    print(f"[OK] 書き出し完了: {output_path} ({size_mb:.2f} MB)")

    if size_mb > MAX_SIZE_MB:
        print(
            f"[WARN] ファイルサイズが厳守上限（{MAX_SIZE_MB} MB）を超えています。"
            "テクスチャ解像度（1024px以下）やポリゴン数を削減してください。"
        )
    elif size_mb > TARGET_SIZE_MB:
        print(
            f"[NOTE] ファーストビュー目標サイズ（{TARGET_SIZE_MB} MB）をやや超えています。"
        )
    else:
        print("[PASS] Web 配信サイズ基準を満たしています！")


if __name__ == "__main__":
    export_web_glb()
